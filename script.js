// ========================================
// INGGRISMUDAH - COMPLETE INTERACTIVE SCRIPT
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // AUTHENTICATION SYSTEM
    // ========================================
    
    function checkLoginState() {
        const user = localStorage.getItem('inggrisUser');
        const loginBtn = document.getElementById('loginBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (user && loginBtn && logoutBtn) {
            const userData = JSON.parse(user);
            loginBtn.classList.add('hidden');
            logoutBtn.classList.remove('hidden');
            
            // Update user profile
            const userProfiles = document.querySelectorAll('.user-profile span');
            userProfiles.forEach(profile => {
                profile.textContent = userData.name;
            });
        } else if (loginBtn) {
            logoutBtn?.classList.add('hidden');
            loginBtn.classList.remove('hidden');
            loginBtn.href = 'auth.html';
        }
    }
    
    function loginUser(email, name = 'User') {
        localStorage.setItem('inggrisUser', JSON.stringify({ email, name, joined: new Date().toISOString() }));
        checkLoginState();
        window.location.href = 'dashboard.html';
    }
    
    function logoutUser() {
        if (confirm('Yakin mau keluar? Progress tersimpan!')) {
            localStorage.removeItem('inggrisUser');
            window.location.href = 'index.html';
        }
    }
    
    // Logout confirmation modal
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showLogoutModal();
        });
    }
    
    function showLogoutModal() {
        const modal = document.createElement('div');
        modal.className = 'logout-modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <i class="fas fa-sign-out-alt" style="font-size: 4rem; color: #EF4444; margin-bottom: 1rem;"></i>
                <h3>Keluar dari Akun?</h3>
                <p>Progress belajarmu aman tersimpan.</p>
                <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                    <button class="btn-primary logout-confirm" onclick="logoutUser()">Ya, Keluar</button>
                    <button class="btn-outline logout-cancel" onclick="this.closest('.logout-modal').classList.remove('active')">Batal</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Auto remove after 10s or click outside
        setTimeout(() => modal.remove(), 10000);
        modal.addEventListener('click', function(e) {
            if (e.target === this) this.remove();
        });
    }
    
    // ========================================
    // PROTECTED PAGES (lesson, progress, dashboard)
    // ========================================
    const protectedPages = ['lesson.html', 'progress.html', 'dashboard.html'];
    if (protectedPages.some(page => window.location.pathname.includes(page))) {
        if (!localStorage.getItem('inggrisUser')) {
            window.location.href = 'auth.html?redirect=' + encodeURIComponent(window.location.pathname);
        }
    }
    
    // ========================================
    // AUTH FORMS (auth.html)
    // ========================================
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            loginUser(email);
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelectorAll('input[type="email"]')[0].value;
            const password = this.querySelector('input[type="password"]').value;
            const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
            
            if (password !== confirmPassword) {
                alert('❌ Password tidak cocok!');
                return;
            }
            if (password.length < 6) {
                alert('❌ Password minimal 6 karakter!');
                return;
            }
            
            loginUser(email, name);
        });
    }
    // ========================================
// GUEST DEMO MODE - SKIP LOGIN
// ========================================

function guestDemo() {
    // Login sebagai guest
    localStorage.setItem('inggrisUser', JSON.stringify({
        email: 'guest@demo.com',
        name: 'Guest User 🎭',
        joined: new Date().toISOString(),
        isGuest: true
    }));
    
    // Success animation
    const demoBtn = document.querySelector('.demo-guest-btn');
    demoBtn.innerHTML = '<i class="fas fa-check"></i> Loading...';
    demoBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
    
    // Confetti + redirect
    confettiEffect();
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1200);
    // Confetti Effect
function confettiEffect() {
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position:fixed; left:${Math.random()*100}vw; top:-10px;
                width:${Math.random()*8+4}px; height:${Math.random()*8+4}px;
                background:linear-gradient(45deg, #4F46E5, #10B981, #EF4444);
                border-radius:50%; pointer-events:none; z-index:10000;
                animation: fall 2s linear forwards;
            `;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 2000);
        }, i * 25);
    }
}
}
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(this.dataset.tab + 'Form').classList.add('active');
        });
    });
    
    // Google buttons
    document.querySelectorAll('.btn-google').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('🔥 Google Login - Premium Feature!\nSementara pakai email.');
        });
    });
    
    // ========================================
    // LESSON INTERACTIONS (lesson.html)
    // ========================================
    const startLessonBtn = document.getElementById('startLesson');
    if (startLessonBtn) {
        startLessonBtn.addEventListener('click', function() {
            document.querySelector('.welcome-screen').style.display = 'none';
            document.querySelector('.lesson-progress')?.classList.remove('hidden');
            document.querySelector('.lesson-content')?.classList.remove('hidden');
            showLessonStep(1);
            confettiEffect();
        });
    }
    
    let currentLessonStep = 1;
    function showLessonStep(stepNum) {
        document.querySelectorAll('.lesson-step').forEach((step, index) => {
            step.classList.toggle('active', index + 1 === stepNum);
        });
        currentLessonStep = stepNum;
        updateLessonProgress(stepNum);
    }
    
    // ... (sisa lesson code sama seperti sebelumnya)
    
    // ========================================
    // INITIALIZE
    // ========================================
    checkLoginState();
    
    // Chart.js untuk progress.html
    if (document.getElementById('progressChart')) {
        initProgressChart();
    }
    
    // Confetti function
    function confettiEffect() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position:fixed;left:${Math.random()*100}vw;top:-10px;width:10px;height:10px;
                    border-radius:50%;pointer-events:none;z-index:10000;animation:fall 3s linear forwards;
                    background:[#4F46E5,#10B981,#EF4444,#F59E0B][${Math.floor(Math.random()*4)}]
                `;
                document.body.appendChild(confetti);
                setTimeout(()=>confetti.remove(),3000);
            }, i * 50);
        }
    }
});