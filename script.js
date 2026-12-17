// Feature 1: Mobile navigation menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', function() {
  navLinks.classList.toggle('show');
});

// Feature 2: Theme switching (dark / light mode)
const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark');
});

// Feature 3: Form validation
const form = document.getElementById('bookingForm');

if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const msg = document.getElementById('formMsg');

    if (name === '' || phone === '' || service === '') {
      msg.textContent = 'Please fill in your name, phone number, and service.';
      msg.style.color = 'red';
    } else {
      msg.textContent = 'Thank you, ' + name + '! Your ' + service + ' booking was received.';
      msg.style.color = 'green';
      form.reset();
    }
  });
}
