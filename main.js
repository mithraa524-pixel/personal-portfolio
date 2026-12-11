const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const formNote = document.querySelector('#form-note');

        formNote.textContent =
            'Form validation successful! Message sending is not configured yet.';

        contactForm.reset();
    });
}

const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

if (navToggle && navList) {
    navToggle.addEventListener('click', function() {
        const isOpen = navList.classList.toggle('is-open');

        navToggle.setAttribute('aria-expanded', isOpen);
    });
}

const yearElement = document.querySelector('[data-year]');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
