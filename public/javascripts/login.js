// Form elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');

// Check URL parameters to show signup form if requested
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('show') === 'signup') {
  loginForm.classList.remove('active');
  signupForm.classList.add('active');
  document.title = 'Sign Up | Smonify';
} else {
  document.title = 'Login | Smonify';
}

// Toggle between forms
showSignup.addEventListener('click', e => {
  e.preventDefault();
  loginForm.classList.remove('active');
  signupForm.classList.add('active');
  document.title = 'Sign Up | Smonify';
});

showLogin.addEventListener('click', e => {
  e.preventDefault();
  signupForm.classList.remove('active');
  loginForm.classList.add('active');
  document.title = 'Login | Smonify';
});

// Helper function to show error
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.style.display = 'block';
}

// Helper function to clear errors
function clearErrors() {
  const errorElements = document.querySelectorAll('.error-message');
  errorElements.forEach(element => {
    element.style.display = 'none';
    element.textContent = '';
  });
}

// Handle login submission
loginForm.addEventListener('submit', async e => {
  e.preventDefault();
  clearErrors();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  try {
    loginForm.classList.add('loading');
    const response = await fetch('/login/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, rememberMe }),
    });

    const data = await response.json();

    if (data.success) {
      // Store token and user name
      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.user.name);
      // Redirect to dashboard or home page
      window.location.href = '/home';
    } else {
      showError('loginEmailError', data.message);
    }
  } catch (error) {
    showError('loginEmailError', 'An error occurred. Please try again.');
  } finally {
    loginForm.classList.remove('loading');
  }
});

// Handle signup submission
signupForm.addEventListener('submit', async e => {
  e.preventDefault();
  clearErrors();

  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  // Basic validation
  if (password !== confirmPassword) {
    showError('confirmPasswordError', 'Passwords do not match');
    return;
  }

  if (password.length < 6) {
    showError(
      'signupPasswordError',
      'Password must be at least 6 characters long'
    );
    return;
  }

  try {
    signupForm.classList.add('loading');
    const response = await fetch('/login/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (data.success) {
      alert('✅ Signup successful! Please login.');
      signupForm.classList.remove('active');
      loginForm.classList.add('active');
      signupForm.reset();
    } else {
      showError('signupEmailError', data.message);
    }
  } catch (error) {
    showError('signupEmailError', 'An error occurred. Please try again.');
  } finally {
    signupForm.classList.remove('loading');
  }
});
