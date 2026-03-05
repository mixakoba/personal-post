const postInput = document.getElementById('postIdInput');
const viewPostBtn = document.getElementById('viewPostBtn');
const viewAllBtn = document.getElementById('viewAllBtn');
const postsContainer = document.getElementById('postsContainer');
const loadingText = document.getElementById('loading');

function showLoading(show) {
    loadingText.style.display = show ? 'block' : 'none';
}

function createPostCard(post) {
    const card = document.createElement('div');
    card.classList.add('post-card');

    const title = document.createElement('div');
    title.classList.add('post-title');
    title.textContent = post.title;

    const body = document.createElement('div');
    body.classList.add('post-body');
    body.textContent = post.body;

    card.appendChild(title);
    card.appendChild(body);

    return card;
}

function showError(message) {
    const error = document.createElement('p');
    error.classList.add('error-message');
    error.textContent = message;
    postsContainer.appendChild(error);
}

async function fetchPostById(id) {
    showLoading(true);
    postsContainer.innerHTML = '';

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!response.ok) throw new Error();

        const post = await response.json();
        postsContainer.appendChild(createPostCard(post));

    } catch {
        showError('could not fetch the posts');
    } finally {
        showLoading(false);
    }
}

async function fetchAllPosts() {
    showLoading(true);
    postsContainer.innerHTML = '';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error();

        const posts = await response.json();
        posts.forEach(post => {
            postsContainer.appendChild(createPostCard(post));
        });

    } catch {
        showError('There has been an error');
    } finally {
        showLoading(false);
    }
}

viewPostBtn.addEventListener('click', () => {
    const id = postInput.value.trim();

    if (id && id >= 1 && id <= 100) {
        fetchPostById(id);
    } else {
        postsContainer.innerHTML = '';
        showError('Please enter the right ID (1-100)');
    }
});

viewAllBtn.addEventListener('click', fetchAllPosts);