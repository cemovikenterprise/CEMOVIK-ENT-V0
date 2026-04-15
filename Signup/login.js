// Toggle between Login and Signup
const toggleButtons = document.querySelectorAll('.toggle-form, .btn-toggle');
const container = document.querySelector('.container-auth');

toggleButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        container.classList.toggle('toggle-signup');
    });
});

// Form Submission Handler with Validation
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Validate login form
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form inputs
    const emailInput = loginForm.querySelector('input[type="email"]');
    const passwordInput = loginForm.querySelector('input[type="password"]');
    
    // Validate email
    if (!emailInput.value.trim()) {
        alert('Please enter your email address');
        emailInput.focus();
        return;
    }
    
    // Validate password
    if (!passwordInput.value.trim()) {
        alert('Please enter your password');
        passwordInput.focus();
        return;
    }
    
    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        alert('Please enter a valid email address');
        emailInput.focus();
        return;
    }
    
    console.log('Login submitted with valid data');
    alert('Login functionality would be implemented here');
    loginForm.reset();
});

// Validate signup form
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form inputs
    const fullNameInput = signupForm.querySelector('input[type="text"]');
    const emailInput = signupForm.querySelector('input[type="email"]');
    const passwordInputs = signupForm.querySelectorAll('input[type="password"]');
    const agreeTermsCheckbox = signupForm.querySelector('input[type="checkbox"]');
    
    // Validate full name
    if (!fullNameInput.value.trim()) {
        alert('Please enter your full name');
        fullNameInput.focus();
        return;
    }
    
    if (fullNameInput.value.trim().length < 2) {
        alert('Full name must be at least 2 characters');
        fullNameInput.focus();
        return;
    }
    
    // Validate email
    if (!emailInput.value.trim()) {
        alert('Please enter your email address');
        emailInput.focus();
        return;
    }
    
    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        alert('Please enter a valid email address');
        emailInput.focus();
        return;
    }
    
    // Validate first password
    if (!passwordInputs[0].value.trim()) {
        alert('Please enter a password');
        passwordInputs[0].focus();
        return;
    }
    
    if (passwordInputs[0].value.length < 6) {
        alert('Password must be at least 6 characters');
        passwordInputs[0].focus();
        return;
    }
    
    // Validate confirm password
    if (!passwordInputs[1].value.trim()) {
        alert('Please confirm your password');
        passwordInputs[1].focus();
        return;
    }
    
    // Check if passwords match
    if (passwordInputs[0].value !== passwordInputs[1].value) {
        alert('Passwords do not match. Please try again.');
        passwordInputs[1].focus();
        return;
    }
    
    // Validate terms & conditions checkbox
    if (!agreeTermsCheckbox.checked) {
        alert('Please agree to the Terms & Conditions');
        return;
    }
    
    console.log('Signup submitted with valid data');
    alert('Account creation functionality would be implemented here');
    signupForm.reset();
    agreeTermsCheckbox.checked = false;
});

// Add real-time validation feedback for better UX
const allInputs = document.querySelectorAll('.form-group input');

allInputs.forEach(input => {
    // Focus effect
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
    
    // Mark required fields
    if (input.hasAttribute('required')) {
        const parent = input.parentElement;
        if (!parent.querySelector('.required-mark')) {
            const requiredMark = document.createElement('span');
            requiredMark.className = 'required-mark';
            requiredMark.textContent = ' *';
            requiredMark.style.color = 'red';
            requiredMark.style.marginLeft = '2px';
            const label = parent.querySelector('label');
            if (label) {
                label.appendChild(requiredMark);
            }
        }
    }
});

// Prevent form submission with empty required fields on page load
document.addEventListener('DOMContentLoaded', function() {
    // Ensure HTML5 required attributes are working
    loginForm.setAttribute('novalidate', 'false');
    signupForm.setAttribute('novalidate', 'false');
});
