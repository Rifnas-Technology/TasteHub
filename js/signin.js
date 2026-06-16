document.addEventListener('DOMContentLoaded', () => {
    const signinForm = document.getElementById('signinForm');
    const loginStatus = document.getElementById('loginStatus');
    const loginBtn = document.getElementById('loginBtn');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {

            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
            const password = passwordInput.value;

            if (!email || !password) {
                showStatus('Please enter both email and password.', 'error');
                return;
            }

            const originalBtnText = loginBtn.textContent;
            loginBtn.textContent = 'Signing in...';
            loginBtn.disabled = true;
            loginBtn.style.opacity = '0.7';

            setTimeout(() => {

                showStatus('Welcome back! Redirecting...', 'success');

                setTimeout(() => {
                    window.location.href = 'index.html'; 
                }, 1500);

                loginBtn.textContent = originalBtnText;
                loginBtn.disabled = false;
                loginBtn.style.opacity = '1';

            }, 1500); 
        });
    }

    function showStatus(message, type) {
        loginStatus.textContent = message;
        loginStatus.className = `form-status ${type}`;
        loginStatus.style.display = 'block';
    }
});
