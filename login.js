const API = "http://localhost:5000"
// 1. Tab Switching Logic
function switchForm(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const buttons = document.querySelectorAll('.toggle-btn');
    const subtext = document.getElementById('brand-subtext');

    // Clear any existing alert messages when switching tabs
    clearAlert();

    if (type === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        buttons[0].classList.add('active');
        buttons[1].classList.remove('active');
        subtext.innerText = "Welcome back! Please log in.";
    } else {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        buttons[1].classList.add('active');
        buttons[0].classList.remove('active');
        subtext.innerText = "Join our e-commerce community today.";
    }
}

// 2. Helper to display feedback messages dynamically
function showAlert(message, isError = false) {
    clearAlert();
    const container = document.querySelector('.container');
    const formToggle = document.querySelector('.form-toggle');

    const alertBox = document.createElement('div');
    alertBox.id = 'auth-alert';
    alertBox.innerText = message;
    alertBox.style.padding = '12px';
    alertBox.style.borderRadius = '8px';
    alertBox.style.marginBottom = '20px';
    alertBox.style.fontSize = '0.875rem';
    alertBox.style.fontWeight = '500';
    alertBox.style.textAlign = 'center';

    if (isError) {
        alertBox.style.backgroundColor = '#fee2e2';
        alertBox.style.color = '#991b1b';
        alertBox.style.border = '1px solid #f87171';
    } else {
        alertBox.style.backgroundColor = '#dcfce7';
        alertBox.style.color = '#166534';
        alertBox.style.border = '1px solid #4ade80';
    }

    container.insertBefore(alertBox, formToggle.nextSibling);
}

function clearAlert() {
    const existingAlert = document.getElementById('auth-alert');
    if (existingAlert) existingAlert.remove();
}

// 3. Handle Login Submission
document.getElementById('login-form').addEventListener('submit', async function (e) {
    e.preventDefault(); // Prevent page reload
    clearAlert();

    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerText;

    // Gather form data
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const remember = this.querySelector('input[name="remember"]').checked;

    // Set loading state
    submitBtn.innerText = 'Signing in...';
    submitBtn.disabled = true;

    try {
        // Send data to your backend API
        const response = await fetch(`${API}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert('Login successful! Redirecting...');
            // Redirect user (e.g., to dashboard or home page)
            setTimeout(() => {
                window.location.href = './index.html';
            }, 1000);
        } else {
            showAlert(data.message || 'Invalid email or password.', true);
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Unable to connect to the server. Please try again.', true);
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
});

document.getElementById('signup-form').addEventListener('submit', async function (e) {
    e.preventDefault(); // Prevent page reload
    clearAlert();

    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerText;

    // Gather form data
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const role = document.getElementById('signup-role').value;
    const password = document.getElementById('signup-password').value;

    // Extra validation
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters long.', true);
        return;
    }

    // Set loading state
    submitBtn.innerText = 'Creating account...';
    submitBtn.disabled = true;

    try {
        // Send data to your backend API
        const response = await fetch(`${API}/api/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, role, password })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert('Account created successfully! Please log in.');
            this.reset(); // Clear the signup form
            // Automatically switch to login tab after 1.5 seconds
            setTimeout(() => {
                window.location.href = './index.html'
                document.getElementById('login-email').value = email; // Pre-fill email
            }, 1500);
        } else {
            showAlert(data.message || 'Failed to create account.', true);
        }
    } catch (error) {
        console.error('Signup error:', error);
        showAlert('Unable to connect to the server. Please try again.', true);
    } finally {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
    }
});

