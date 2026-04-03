/* 
  Lab Summary: 
  This lab helped in building a responsive digital portfolio using Bootstrap and understanding modern UI design practices. 
  It also improved skills in layout design, components usage, and interactivity with jQuery.
*/

// 🛠️ jQuery Component Action
$(document).ready(function () {
    $("#jquery-btn").click(function () {
        alert("jQuery is working! Thanks for clicking the Surprise button! 🎉");
    });
});

// 🛠️ Bootstrap JS Elements Init (Tooltips & Popovers)
document.addEventListener('DOMContentLoaded', () => {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"], [data-bs-content]');
    [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));

    // 🛠️ Form Validation Logic
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Dark Mode Toggle Logic
    const toggleBtn = document.getElementById('toggleTheme');
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const icon = document.getElementById('themeIcon');
        if (document.body.classList.contains('dark')) {
            icon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
            icon.style.color = '#fbbf24';
        } else {
            icon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
            icon.style.color = '';
        }
    });

    // Typed.js
    if (document.getElementById('typed')) {
        new Typed('#typed', {
            strings: ['Full Stack Developer 🚀', 'Software Engineer 💻', 'UI/UX Designer ✨'],
            typeSpeed: 50, backSpeed: 30, loop: true
        });
    }

    // Particles.js
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 60, density: { enable: true, value_area: 800 } },
                color: { value: '#4f46e5' },
                shape: { type: 'circle' },
                opacity: { value: 0.3, random: true },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: '#06b6d4', opacity: 0.2, width: 1 },
                move: { enable: true, speed: 2, direction: 'none', random: true, out_mode: 'out' }
            },
            interactivity: {
                detect_on: "canvas",
                events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" }, resize: true },
                modes: { grab: { distance: 140, line_linked: { opacity: 1 } }, push: { particles_nb: 4 } }
            },
            retina_detect: true
        });
    }

    // ScrollReveal
    if (typeof ScrollReveal !== 'undefined') {
        ScrollReveal().reveal('.reveal-up', { distance: '60px', duration: 1500, delay: 200, origin: 'bottom' });
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Animate Progress Bars
const animateProgress = () => {
    document.querySelectorAll('.progress-bar').forEach(bar => {
        if (bar.getBoundingClientRect().top < window.innerHeight - 50) {
            bar.style.width = bar.getAttribute('data-width');
        }
    });
};
window.addEventListener('scroll', animateProgress);
setTimeout(animateProgress, 500);
