const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navLinks.classList.toggle('open', !isOpen);
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
if (form) {
  const fields = ['name', 'email', 'message'];

  fields.forEach((fieldName) => {
    const field = form.elements[fieldName];
    field.addEventListener('input', () => {
      if (field.value.trim()) {
        field.removeAttribute('aria-invalid');
        document.querySelector(`#${fieldName}-error`).textContent = '';
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    fields.forEach((fieldName) => {
      const field = form.elements[fieldName];
      const error = document.querySelector(`#${fieldName}-error`);
      const isEmpty = !field.value.trim();
      const isInvalidEmail = fieldName === 'email' && !field.checkValidity();

      if (isEmpty || isInvalidEmail) {
        field.setAttribute('aria-invalid', 'true');
        error.textContent = isInvalidEmail
          ? 'Enter a valid email address.'
          : `Please enter your ${fieldName}.`;
        firstInvalid ||= field;
      } else {
        field.removeAttribute('aria-invalid');
        error.textContent = '';
      }
    });

    const serviceSelected = form.querySelector('input[name="service"]:checked');
    const status = document.querySelector('#form-status');

    if (!serviceSelected) {
      status.textContent = 'Please choose a service.';
      form.querySelector('input[name="service"]').focus();
      return;
    }

    if (firstInvalid) {
      status.textContent = 'Please correct the highlighted fields.';
      firstInvalid.focus();
      return;
    }

    status.textContent = 'Thanks. Your enquiry is ready to send.';
    form.reset();
  });
}
