
/* =========================================
   1. CONTACT FORM FUNCTIONALITY
========================================= */

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const formNote = document.querySelector('#form-note');

        if (formNote) {
            formNote.textContent =
                'Form validation successful! Message sending is not configured yet.';
        }

        contactForm.reset();
    });
}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

if (navToggle && navList) {

    navToggle.addEventListener('click', function() {

        const isOpen = navList.classList.toggle('is-open');

        navToggle.setAttribute('aria-expanded', isOpen);

    });

}


/* =========================================
   3. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.querySelector('[data-year]');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   4. LIGHT / DARK THEME SWITCHER
========================================= */

const themeToggle = document.querySelector('#theme-toggle');

if (themeToggle) {

    // Get previously saved theme
    const savedTheme = localStorage.getItem('portfolio-theme');

    // Apply saved theme
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Update button appearance
    function updateThemeButton() {

        const isDark =
            document.documentElement.getAttribute('data-theme') === 'dark';

        themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';

        themeToggle.setAttribute(
            'aria-label',
            isDark ? 'Switch to light mode' : 'Switch to dark mode'
        );

        themeToggle.setAttribute('aria-pressed', isDark);

    }

    updateThemeButton();

    // Switch theme when clicked
    themeToggle.addEventListener('click', function() {

        const isDark =
            document.documentElement.getAttribute('data-theme') === 'dark';

        if (isDark) {

            document.documentElement.removeAttribute('data-theme');

            localStorage.setItem('portfolio-theme', 'light');

        } else {

            document.documentElement.setAttribute('data-theme', 'dark');

            localStorage.setItem('portfolio-theme', 'dark');

        }

        updateThemeButton();

    });

}
