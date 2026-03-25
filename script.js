document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    // Error display elements
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    form.addEventListener('submit', (event) => {
        let isValid = true;

        // Reset error messages on submission attempt
        usernameError.style.display = 'none';
        emailError.style.display = 'none';
        passwordError.style.display = 'none';

        // Validate Username: ensure it's not empty
        if (username.value.trim() === '') {
            usernameError.style.display = 'block';
            isValid = false;
        }

        // Validate Email: ensure it matches standard format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            emailError.style.display = 'block';
            isValid = false;
        }

        // Validate Password: ensure minimum length
        if (password.value.trim().length < 6) {
            passwordError.style.display = 'block';
            isValid = false;
        }

        // Prevent form submission for invalid data
        if (!isValid) {
            event.preventDefault();
        } else {
            // Prevent actual submission for demonstration purposes
            event.preventDefault(); 
            alert('Form submitted successfully!');
        }
    });
});