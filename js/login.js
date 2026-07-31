document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    // Handle Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const userid = document.getElementById('userid').value;
        const password = document.getElementById('password').value;

        if (userid && password) {
            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('nexus_users') || '[]');
            
            // Check if user matches any registered user or default admin
            const isValidUser = users.some(u => u.userid === userid && u.password === password) || 
                               (userid === 'admin' && password === 'password');

            if (isValidUser) {
                const btn = document.getElementById('login-btn');
                btn.innerText = 'Signing in...';
                btn.disabled = true;

                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 800);
            } else {
                showToast('Invalid User ID or Password. Please try again.');
            }
        }
    });
});
