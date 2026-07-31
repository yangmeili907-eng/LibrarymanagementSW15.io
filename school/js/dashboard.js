document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logout-btn');

    // Handle Logout
    logoutBtn.addEventListener('click', () => {
        // Redirect back to login page
        window.location.href = 'index.html';
    });
});
