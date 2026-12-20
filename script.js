
/* =========================
   GRACE WEB STUDIO
   JavaScript
========================= */

// 1. Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// 2. Reveal sections on scroll

const sections = document.querySelectorAll(
    '.about, .services, .contact, .service-card'
);

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(25px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// 3. Navbar scroll effect

const header = document.querySelector('header');

window.addEventListener('scroll', () => {

    if (window.scrollY > 50) {
        header.style.background = 'rgba(11, 11, 13, 0.95)';
        header.style.backdropFilter = 'blur(12px)';
    } else {
        header.style.background = '#0b0b0d';
        header.style.backdropFilter = 'none';
    }

});


// 4. Footer year update

const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Grace Web Studio. All rights reserved.`;
}


// 5. Welcome message in console

console.log(
    'Welcome to Grace Web Studio. Creating with purpose.'
);

