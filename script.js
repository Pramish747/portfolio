let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let navLinks = document.querySelectorAll('.navbar a');
let sections = document.querySelectorAll('section[id]');
let contactForm = document.querySelector('#contact-form');
let formStatus = document.querySelector('#form-status');

menuIcon.onclick = () => {
    let isOpen = navbar.classList.toggle('active');
    menuIcon.classList.toggle('active', isOpen);
    menuIcon.querySelector('i').className = isOpen ? 'bx bx-x' : 'bx bx-menu';
    menuIcon.setAttribute('aria-expanded', String(isOpen));
    menuIcon.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
};

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');
        menuIcon.setAttribute('aria-label', 'Open navigation');
    });
});

window.addEventListener('scroll', () => {
    let currentSection = 'home';

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 1285) {
        navbar.classList.remove('active');
        menuIcon.classList.remove('active');
        menuIcon.setAttribute('aria-expanded', 'false');
        menuIcon.setAttribute('aria-label', 'Open navigation');
    }
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formStatus.textContent =
        "This form can't send messages yet. Please use the LinkedIn link to contact me directly.";
});
