// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', function () {
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  if (!token) {
    // Redirect to login if not logged in
    window.location.href = '/login';
  } else {
    // Display user name if available
    if (userName) {
      document.getElementById('userNameDisplay').textContent = userName;
    }
  }
});

// Logout function
function handleLogout() {
  // Call backend logout route to destroy session
  fetch('/login/logout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then(response => response.json())
    .then(data => {
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('userName');

      // Redirect to login page
      window.location.href = '/login';
    })
    .catch(error => {
      console.error('Logout error:', error);
      // Even if backend call fails, clear local storage and redirect
      localStorage.removeItem('token');
      localStorage.removeItem('userName');
      window.location.href = '/login';
    });
}
