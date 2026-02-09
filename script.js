// script.js

// Toggle mobile navigation menu
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Scroll-reveal animations
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150; // trigger point
        if (elementTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);
