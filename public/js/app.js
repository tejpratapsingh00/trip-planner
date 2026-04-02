document.addEventListener('DOMContentLoaded', () => {
    
    // Simple routing check
    const path = window.location.pathname;

    if (path.includes('auth.html')) {
        initAuthPage();
    }
});

function initAuthPage() {
    const urlParams = new URLSearchParams(window.location.search);
    let isRegister = urlParams.get('mode') === 'register';

    const authForm = document.getElementById('auth-form');
    const authTitle = document.getElementById('auth-title');
    const authBtn = document.getElementById('auth-btn');
    const toggleAuthBtn = document.getElementById('toggle-auth-btn');
    const authToggleText = document.getElementById('auth-toggle-text');
    const errorMsg = document.getElementById('auth-error');

    function updateUI() {
        if (isRegister) {
            authTitle.textContent = 'Create Account';
            authBtn.textContent = 'Sign Up';
            authToggleText.textContent = 'Already have an account?';
            toggleAuthBtn.textContent = 'Login';
        } else {
            authTitle.textContent = 'Welcome Back';
            authBtn.textContent = 'Login';
            authToggleText.textContent = "Don't have an account?";
            toggleAuthBtn.textContent = 'Sign up';
        }
        errorMsg.classList.add('hidden');
    }

    toggleAuthBtn.addEventListener('click', (e) => {
        e.preventDefault();
        isRegister = !isRegister;
        updateUI();
    });

    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const endpoint = isRegister ? '/auth/register' : '/auth/login';
            const data = await apiFetch(endpoint, 'POST', { username, password });
            
            // Store token
            localStorage.setItem('token', data.token);
            
            // Redirect
            window.location.href = 'dashboard.html';
        } catch (error) {
            errorMsg.textContent = error.message;
            errorMsg.classList.remove('hidden');
        }
    });

    updateUI();
}
