document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value;
        const userid = document.getElementById('userid').value;
        const password = document.getElementById('password').value;

        if (fullname && userid && password) {
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('nexus_users') || '[]');
            const userExists = users.some(u => u.userid === userid);

            if (userExists) {
                showToast('User ID already exists. Please choose another one.');
                return;
            }

            // Save new user
            users.push({ fullname, userid, password });
            localStorage.setItem('nexus_users', JSON.stringify(users));

            const btn = document.getElementById('register-btn');
            btn.innerText = 'Creating account...';
            btn.disabled = true;

            setTimeout(() => {
                showToast('Registration successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }, 800);
        }
    });
});
