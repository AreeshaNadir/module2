// user.js

// 1. Elements ko select karna
const modal = document.getElementById('postModal');
const modalData = document.getElementById('modalData');
const closeBtn = document.querySelector('.close-modal');

// 2. Click Event Listener (Event Delegation use kar rahe hain)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('read-more')) {
        
        // Card se data nikalna
        const card = e.target.closest('.post-card');
        const title = card.querySelector('h3').innerText;
        const meta = card.querySelector('.meta').innerText;
        const imgUrl = card.querySelector('.post-image').style.backgroundImage.slice(5, -2);
        
        // Note: Real app mein aap Supabase se poora content fetch karenge
        // Filhal hum dummy full text use kar rahe hain
        const fullContent = "This is the full detailed content of the post. " + card.querySelector('.excerpt').innerText.repeat(5);

        // 3. Modal mein data bharna
        modalData.innerHTML = `
            <img src="${imgUrl}" alt="Post Image">
            <h2>${title}</h2>
            <p style="color: #666; font-weight: 500;">${meta}</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <p class="full-content">${fullContent}</p>
        `;

        // 4. Modal dikhana
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Background scroll rokne ke liye
    }
});

// 5. Modal close karne ki functionality
closeBtn.onclick = () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
};

// Bahar click karne par band hona
window.onclick = (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};