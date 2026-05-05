// Simple interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for nav links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Hero buttons scroll to search and teachers
    const teachBtn = document.querySelector('.btn-primary');
    const learnBtn = document.querySelector('.btn-secondary');
    
    if (teachBtn) {
        teachBtn.addEventListener('click', () => {
            document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (learnBtn) {
        learnBtn.addEventListener('click', () => {
            document.querySelector('#search').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Connect buttons - simple alert for demo
    const connectBtns = document.querySelectorAll('.btn-connect');
    connectBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const teacherName = this.closest('.teacher-card').querySelector('h3').textContent;
            alert(`Connecting with ${teacherName}! Feature coming soon.`);
        });
    });

    // Add skill buttons
    const addBtns = document.querySelectorAll('.btn-add');
    addBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const skill = input.value.trim();
            if (skill) {
                alert(`Added skill: ${skill}`);
                input.value = '';
            }
        });
    });

    // Search functionality (demo)
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value;
                alert(`Searching for: ${query}`);
            }
        });
    }
});
