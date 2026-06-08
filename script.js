// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-up').forEach((elem) => {
    observer.observe(elem);
});

// Simple Nav Drawer Toggle Logic
const menuBtn = document.querySelector('header button[aria-label="Menu"]');
const drawer = document.querySelector('nav');
const overlay = document.getElementById('nav-overlay');
const closeBtn = document.getElementById('close-nav');

function toggleNav() {
    const isOpen = !drawer.classList.contains('translate-x-full');
    if (isOpen) {
        drawer.classList.add('translate-x-full');
        overlay.classList.remove('opacity-100', 'pointer-events-auto');
        overlay.classList.add('opacity-0', 'pointer-events-none');
    } else {
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('opacity-0', 'pointer-events-none');
        overlay.classList.add('opacity-100', 'pointer-events-auto');
    }
}

if(menuBtn) menuBtn.addEventListener('click', toggleNav);
if(closeBtn) closeBtn.addEventListener('click', toggleNav);
if(overlay) overlay.addEventListener('click', toggleNav);

// Close nav when clicking a link
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', toggleNav);
});
