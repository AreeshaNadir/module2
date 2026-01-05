
import supabase from './config.js'
// Select post container
const postGrid = document.getElementById('post-display-area');

// Create modal dynamically
const modal = document.createElement('div');
modal.id = 'postModal';
modal.style.cssText = `
    display: none;
    position: fixed;
    top:0;
    left:0;
    width:100%;
    height:100%;
    background: rgba(0,0,0,0.6);
    align-items:center;
    justify-content:center;
    z-index: 9999;
`;
modal.innerHTML = `
    <div style="background:white;max-width:600px;width:90%;padding:20px;border-radius:12px;position:relative;">
        <span id="closeModal" style="position:absolute;top:10px;right:15px;cursor:pointer;font-size:20px;">&times;</span>
        <h2 id="modalTitle"></h2>
        <p id="modalMeta" style="color:#555;font-size:0.9rem;"></p>
        <img id="modalImage" src="" style="width:100%;border-radius:8px;margin:10px 0;display:none;">
        <p id="modalContent" style="line-height:1.6;color:#333;"></p>
    </div>
`;
document.body.appendChild(modal);

// Modal elements
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalImage = document.getElementById('modalImage');
const modalContent = document.getElementById('modalContent');

// Close modal event
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Load posts from existing HTML (static example)
function initReadMore() {
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    readMoreButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const postCard = btn.closest('.post-card');
            const title = postCard.querySelector('h3').innerText;
            const meta = postCard.querySelector('.meta').innerText;
            const excerpt = postCard.querySelector('.excerpt').innerText;
            const imageDiv = postCard.querySelector('.post-image');
            const bgImage = imageDiv.style.backgroundImage.slice(5, -2); // remove url("")

            // Set modal content
            modalTitle.innerText = title;
            modalMeta.innerText = meta;
            modalContent.innerText = excerpt.replace(/\.\.\.$/, ''); // full content (or excerpt for demo)
            if(bgImage){
                modalImage.src = bgImage;
                modalImage.style.display = 'block';
            } else {
                modalImage.style.display = 'none';
            }

            modal.style.display = 'flex';
        });
    });
}

// Initialize on page load
initReadMore();


