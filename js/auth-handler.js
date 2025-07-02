document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');

    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            // Show loading state
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Authenticating...';
            submitBtn.disabled = true;
            
            // Attempt login
            await login(email, password);
            
            // Redirect to dashboard on success
            window.location.href = 'index.html';
        } catch (error) {
            // Show error message
            loginError.textContent = error.message;
            loginError.style.display = 'block';
            
            // Reset button
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-sign-in-alt me-1"></i> Login';
            submitBtn.disabled = false;
        }
    });
});

// Add logout functionality to all pages
document.addEventListener('DOMContentLoaded', function() {
    const logoutLinks = document.querySelectorAll('.logout-link');
    
    logoutLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            logout().then(() => {
                window.location.href = 'login.html';
            });
        });
    });
});


auth.onAuthStateChanged((user) => {
    const publicPages = ['login.html'];
    const currentPage = location.pathname.split('/').pop();
    
    if (!user && !publicPages.includes(currentPage)) {
        localStorage.setItem('redirectUrl', location.pathname);
        location.href = 'login.html';
    }
    if (user && currentPage === 'login.html') {
        const redirectUrl = localStorage.getItem('redirectUrl') || 'index.html';
        location.href = redirectUrl;
    }
});