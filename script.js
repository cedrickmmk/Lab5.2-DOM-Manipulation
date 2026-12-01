// 1.  DOM elements
let registrationForm = document.getElementById('registrationForm');
let usernameInput = document.getElementById('username');
let emailInput = document.getElementById('email');

let passwordInput = document.getElementById('password');
let confirmPasswordInput = document.getElementById('confirmPassword');
let usernameError = document.getElementById('usernameError');

let emailError = document.getElementById('emailError');
let passwordError = document.getElementById('passwordError');
let confirmPasswordError = document.getElementById('confirmPasswordError');

// 2. Load saved username from localStorage on page load

window.addEventListener('DOMContentLoaded', () => {
    let savedUsername = localStorage.getItem('registeredUsername');

    if (savedUsername) {
        usernameInput.value = savedUsername;
    }
});

// Helper function to toggle input border styles

function setFieldState(inputEl, errorEl, message) {
    errorEl.textContent = message;

    if (message) {
    inputEl.classList.add('invalid');
    inputEl.classList.remove('valid');
    return false;
    
    } else {
    inputEl.classList.remove('invalid');
    inputEl.classList.add('valid');
    return true;
    }
}

// 3. Individual field validation functions 

function validateUsername() {
    if (usernameInput.validity.valueMissing) {
    return setFieldState(usernameInput, usernameError, 'Username is required.');
    }

    if (usernameInput.validity.tooShort) {
    return setFieldState(usernameInput, usernameError, 'Username must be at least 3 characters.');
    }

    return setFieldState(usernameInput, usernameError, '');
}

function validateEmail() {
    if (emailInput.validity.valueMissing) {
    return setFieldState(emailInput, emailError, 'Email address is required.');
    }

    if (emailInput.validity.typeMismatch) {
    return setFieldState(emailInput, emailError, 'Please enter a valid email address (e.g., user@example.com).');
    }

    return setFieldState(emailInput, emailError, '');
}

function validatePassword() {
    if (passwordInput.validity.valueMissing) {
    return setFieldState(passwordInput, passwordError, 'Password is required.');
    }

    if (passwordInput.validity.tooShort) {
    return setFieldState(passwordInput, passwordError, 'Password must be at least 8 characters long.');
    }

    if (passwordInput.validity.patternMismatch) {
    return setFieldState(
    passwordInput,
    passwordError,
    'Password must include uppercase, lowercase, and at least one number.'
    );
    }
return setFieldState(passwordInput, passwordError, '');
}

function validateConfirmPassword() {
    if (confirmPasswordInput.validity.valueMissing) {
    return setFieldState(confirmPasswordInput, confirmPasswordError, 'Please confirm your password.');
    }

    if (confirmPasswordInput.value !== passwordInput.value) {
    return setFieldState(confirmPasswordInput, confirmPasswordError, 'Passwords do not match.');
    }

    return setFieldState(confirmPasswordInput, confirmPasswordError, '');
}

// 4. Real-time validation with 'input'

usernameInput.addEventListener('input', validateUsername);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
validatePassword();

// Re-check confirmPassword if user already started typing in it
if (confirmPasswordInput.value.length > 0) {
validateConfirmPassword();
}
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

// 5. Form submission handler

registrationForm.addEventListener('submit', (event) => {
event.preventDefault();

    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid) {

    // Save username to localStorage
    localStorage.setItem('registeredUsername', usernameInput.value.trim());

    alert('Registration successful! Your username has been saved.');

    // Reset form and clear validation borders
    registrationForm.reset();
    [usernameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
    input.classList.remove('valid', 'invalid');
    });

    // Re-populate saved username so persistence is visible
    usernameInput.value = localStorage.getItem('registeredUsername');
    } else {

    // Focus on the first invalid input field
    const firstInvalid = registrationForm.querySelector('.invalid');
    if (firstInvalid) {
    firstInvalid.focus();
    }
    }
});
