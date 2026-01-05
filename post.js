
import supabase from './config.js'

const modal = document.querySelector('.modal-container');
const closeBtn = document.querySelector('.close-icon');
const postForm = document.querySelector('.post-form');
const postList = document.createElement('div'); // Posts dikhane ke liye container
postList.id = 'post-display-area';
document.body.appendChild(postList);

let editMode = false;
let editId = null;

// 1. Modal Close
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    postForm.reset();
    editMode = false;
});

// 2. Form Submit (Create or Update)
postForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = postForm.querySelector('input[type="text"]').value;
    const content = postForm.querySelector('textarea').value;

    if (!title || !content) {
        alert("Please fill all fields!");
        return;
    }

    if (editMode) {
        // EDIT LOGIC: Yahan hum purani post update karenge
        updatePostUI(editId, title, content);
        alert("Post Updated!");
    } else {
        // CREATE LOGIC: Nayi post generate karenge
        const id = Date.now(); // Unique ID for each post
        createPostUI(id, title, content);
        alert("Post Published!");
    }

    postForm.reset();
    editMode = false;
    editId = null;
});

// 3. UI mein Post dikhane ka function
function createPostUI(id, title, content) {
    const postCard = document.createElement('div');
    postCard.className = 'post-card';
    postCard.setAttribute('data-id', id);
    postCard.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
        <div class="actions">
            <button onclick="editPost(${id})" class="edit-btn">Edit</button>
            <button onclick="deletePost(${id})" class="delete-btn">Delete</button>
        </div>
    `;
    postList.prepend(postCard);
}

// 4. Delete Function
window.deletePost = (id) => {
    if (confirm("Are you sure you want to delete?")) {
        const post = document.querySelector(`[data-id="${id}"]`);
        post.remove();
    }
};

// 5. Edit Function (Form mein wapas data bharna)
window.editPost = (id) => {
    const post = document.querySelector(`[data-id="${id}"]`);
    const title = post.querySelector('h3').innerText;
    const content = post.querySelector('p').innerText;

    postForm.querySelector('input[type="text"]').value = title;
    postForm.querySelector('textarea').value = content;
    
    editMode = true;
    editId = id;
    modal.style.display = 'block'; // Modal open karein edit ke liye
};

// UI Update karne ke liye (Edit ke baad)
function updatePostUI(id, title, content) {
    const post = document.querySelector(`[data-id="${id}"]`);
    post.querySelector('h3').innerText = title;
    post.querySelector('p').innerText = content;
}
