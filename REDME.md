# Interactive User Registration Form (Lab 2)

A responsive, client-side user registration form built with HTML5, CSS3, and vanilla JavaScript. It features real-time input validation using the Constraint Validation API, custom error messages, and `localStorage` persistence for the user's username.

## [Live Demo](https://cedrickmmk.github.io/Lab5.2-DOM-Manipulation/)

## Features
* **Real-Time Validation:** Validates username length, email format, password strength, and password confirmation as the user types.
* **Constraint Validation API:** Uses `validity` properties (`valueMissing`, `tooShort`, `typeMismatch`, `patternMismatch`) paired with custom error spans.
* **Local Storage Persistence:** Automatically saves the registered username upon valid submission and pre-fills it when the page reloads.
* **Focus Management:** Prevents invalid form submission and automatically moves focus to the first invalid field.

## Reflection Questions

### 1. How did `event.preventDefault()` help in handling form submission?
By default, submitting an HTML `<form>` refreshes the page or navigates to a server URL, which would wipe out our JavaScript state and error messages. Calling `event.preventDefault()` stopped the browser's default reload behavior so JavaScript could run final validation checks, display error messages or a success alert, and save the username to `localStorage`.

### 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
HTML5 validation attributes (`required`, `minlength`, `type="email"`, `pattern`) define built-in browser rules directly in markup, while JavaScript validation uses event listeners and logic to inspect `input.validity`, check cross-field rules (like matching passwords), and update custom UI elements. Using both lets us leverage standard browser rule definitions via the Constraint Validation API while maintaining full control over real-time error messages and styling with `novalidate`.

### 3. Explain how you used `localStorage` to persist and retrieve the username. What are the limitations of `localStorage` for storing sensitive data?
When the form passes validation on submit, `localStorage.setItem('registeredUsername', usernameInput.value.trim())` saves the username in the browser. On page load, `localStorage.getItem('registeredUsername')` retrieves that string and pre-fills the username field. `localStorage` should never store sensitive data like passwords or tokens because it is unencrypted plain text and can be read by any JavaScript running on the page (making it vulnerable to Cross-Site Scripting/XSS attacks).

### 4. Describe a challenge you faced in implementing the real-time validation and how you solved it.
A key challenge was keeping the "Confirm Password" error state accurate if a user edited the main "Password" field *after* already typing a matching confirmation password. I solved this by calling `validateConfirmPassword()` inside the `passwordInput` `input` event listener whenever `confirmPasswordInput` already contained text, ensuring both fields stay synchronized in real time.

### 5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
I placed a dedicated `<span class="error-message">` with a fixed `min-height: 1em` directly underneath each input so error text appears right next to the problem field without causing the layout to jump. Specific, actionable messages (such as explaining exact password character requirements) appear immediately during `input` events and clear automatically as soon as the user fixes the mistake.

## Author
**Cedrick Mbuyamba**
