const wrapper = document.querySelector('.wrapper');

// Switch between Login & Register
function registerActive() {
    wrapper.classList.add('active');
}
function loginActive() {
    wrapper.classList.remove('active');
}

// Utility functions
function showError(input, message) {
    let error = input.parentElement.querySelector('.error-text');
    if (!error) {
        error = document.createElement('small');
        error.className = 'error-text';
        error.style.color = 'red';
        error.style.fontSize = '14px';
        error.style.display = 'block';
        input.parentElement.appendChild(error);
    }
    error.textContent = message;
}

function clearError(input) {
    const error = input.parentElement.querySelector('.error-text');
    if (error) error.textContent = '';
}

// ---------------- REGISTER FORM ----------------
const registerForm = document.querySelector('.register form');
const regName = registerForm.querySelector('input[placeholder="Full Name"]');
const regEmail = registerForm.querySelector('input[type="email"]');
const regPass = registerForm.querySelector('input[placeholder="password"]');
const regConfirm = registerForm.querySelector('input[placeholder="confirm password"]');
const regPhone = registerForm.querySelector('input[type="tel"]');
const regCheck = registerForm.querySelector('input[name="terms"]');

// LIVE VALIDATION
regName.addEventListener('input', () => {
    if (regName.value.trim() === '') showError(regName, 'Full Name is required');
    else clearError(regName);
});

regEmail.addEventListener('input', () => {
    if (regEmail.value.trim() === '') showError(regEmail, 'Email is required');
    else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(regEmail.value))
        showError(regEmail, 'Enter a valid email');
    else clearError(regEmail);
});

regPass.addEventListener('input', () => {
    if (regPass.value.trim() === '') showError(regPass, 'Password is required');
    else if (regPass.value.length < 6)
        showError(regPass, 'Password must be at least 6 characters');
    else clearError(regPass);
});

regConfirm.addEventListener('input', () => {
    if (regConfirm.value.trim() === '') showError(regConfirm, 'Confirm your password');
    else if (regConfirm.value !== regPass.value)
        showError(regConfirm, 'Passwords do not match');
    else clearError(regConfirm);
});

regPhone.addEventListener('input', () => {
    if (regPhone.value.trim() === '') showError(regPhone, 'Phone number is required');
    else if (!/^\d{10}$/.test(regPhone.value))
        showError(regPhone, 'Enter a valid 10-digit number');
    else clearError(regPhone);
});

regCheck.addEventListener('change', () => {
    let checkboxError = registerForm.querySelector('.checkbox-error');
    if (!checkboxError) {
        checkboxError = document.createElement('small');
        checkboxError.className = 'checkbox-error';
        checkboxError.style.color = 'red';
        checkboxError.style.fontSize = '15px';
        regCheck.parentElement.appendChild(checkboxError);
    }
    checkboxError.textContent = regCheck.checked ? '' : 'You must agree before registering';
});

// Register form submit
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger validations again
    regName.dispatchEvent(new Event('input'));
    regEmail.dispatchEvent(new Event('input'));
    regPass.dispatchEvent(new Event('input'));
    regConfirm.dispatchEvent(new Event('input'));
    regPhone.dispatchEvent(new Event('input'));
    regCheck.dispatchEvent(new Event('change'));

    const hasError =
        registerForm.querySelectorAll('.error-text:not(:empty)').length > 0 ||
        (registerForm.querySelector('.checkbox-error')?.textContent ?? '') !== '';

    if (!hasError && regCheck.checked) {
        const user = {
            name: regName.value.trim(),
            email: regEmail.value.trim(),
            password: regPass.value,
            phone: regPhone.value.trim(),
        };

        // Save user data to localStorage
        localStorage.setItem(user.name, JSON.stringify(user));

        alert('Registration successful!');
        registerForm.reset();
        loginActive();
    }
});

// LOGIN FORM
const loginForm = document.querySelector('.login form');
const loginUser = loginForm.querySelector('input[placeholder="Username"]');
const loginPass = loginForm.querySelector('input[placeholder="password"]');

// LIVE VALIDATION
loginUser.addEventListener('input', () => {
    if (loginUser.value.trim() === '') showError(loginUser, 'Username is required');
    else clearError(loginUser);
});

loginPass.addEventListener('input', () => {
    if (loginPass.value.trim() === '') showError(loginPass, 'Password is required');
    else if (loginPass.value.length < 6)
        showError(loginPass, 'Password must be at least 6 characters');
    else clearError(loginPass);
});

// Login form submit
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginUser.dispatchEvent(new Event('input'));
    loginPass.dispatchEvent(new Event('input'));

    const hasError = loginForm.querySelectorAll('.error-text:not(:empty)').length > 0;
    if (hasError) return;

    const name = loginUser.value.trim();
    const password = loginPass.value.trim();

    const storedUser = localStorage.getItem(name);
    if (!storedUser) {
        alert('User not found! Please register first.');
        return;
    }

    const user = JSON.parse(storedUser);
    if (user.password === password) {
        alert(`Login successful!`);
        loginForm.reset();
        window.location.href = "next page.html";
    } else {
        alert('Incorrect password!');
    }
});
