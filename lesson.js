// ========================================
// INGGRISMUDAH - LESSON PAGE JAVASCRIPT
// Full Interactive Features
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // GLOBAL VARIABLES
    // ========================================
    let currentStep = 1;
    let quizScore = 0;
    let totalQuestions = 2;
    let lessonProgress = 24; // 3/7 steps
    
    // Audio samples (base64 or URLs)
    const audioSamples = {
        1: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAo',
        vocab1: 'data:audio/wav;base64,UklGRl4CAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAo'
    };
    
    // Quiz answers
    const quizAnswers = {
        q1: 'c', // went
        q2: 'ate'
    };
    
    // ========================================
    // SIDEBAR & TOPBAR
    // ========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }
    
    // Bookmark toggle
    const bookmarkBtn = document.querySelector('.bookmark-btn');
    bookmarkBtn.addEventListener('click', function() {
        const isActive = this.dataset.active === 'true';
        this.querySelector('i').className = isActive ? 'far fa-bookmark' : 'fas fa-bookmark';
        this.dataset.active = !isActive;
    });
    
    // ========================================
    // LESSON PROGRESS CIRCLE
    // ========================================
    function updateProgressCircle(step) {
        const progressFill = document.querySelector('.progress-fill');
        const progressNumber = document.querySelector('.progress-number');
        
        const circumference = 327; // 2 * π * r (r=52)
        const offset = circumference - (step / 7 * circumference);
        
        progressFill.style.strokeDashoffset = offset;
        progressNumber.textContent = `${step}/7`;
    }
    
    // ========================================
    // STEP NAVIGATION
    // ========================================
    const steps = document.querySelectorAll('.lesson-step');
    const prevBtn = document.getElementById('prevLesson');
    const nextBtn = document.getElementById('nextLesson');
    
    function showStep(stepNum) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 === stepNum);
        });
        
        currentStep = stepNum;
        updateProgressCircle(stepNum);
        
        // Update buttons
        prevBtn.style.display = stepNum === 1 ? 'none' : 'flex';
        nextBtn.textContent = stepNum === 5 ? 'Selesaikan Lesson' : 'Lanjut →';
        
        // Scroll to top of content
        document.querySelector('.lesson-content').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
    
    nextBtn.addEventListener('click', () => {
        if (currentStep < 5) {
            showStep(currentStep + 1);
        } else {
            showCompleteModal();
        }
    });
    
    prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
            showStep(currentStep - 1);
        }
    });
    
    // ========================================
    // VIDEO PLAYER
    // ========================================
    const playVideoBtn = document.getElementById('playVideo');
    playVideoBtn.addEventListener('click', function() {
        const videoContainer = this.parentElement;
        videoContainer.innerHTML = `
            <iframe width="100%" height="100%" 
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0" 
                    frameborder="0" 
                    allowfullscreen>
            </iframe>
        `;
        
        // Simulate video complete after 3 minutes
        setTimeout(() => {
            showStep(2);
        }, 3000);
    });
    
    // ========================================
    // AUDIO PRACTICE
    // ========================================
    const audioButtons = document.querySelectorAll('.audio-play');
    const audioInputs = document.querySelectorAll('.audio-input input');
    const checkAudioBtns = document.querySelectorAll('.check-audio');
    
    audioButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const audio = new Audio(audioSamples[1]);
            audio.play();
            
            // Animate waveform
            const waves = this.parentElement.querySelectorAll('.audio-wave span');
            waves.forEach((wave, i) => {
                wave.style.animationDelay = `${i * 0.1}s`;
                wave.classList.add('playing');
            });
            
            audio.onended = () => {
                waves.forEach(wave => wave.classList.remove('playing'));
            };
        });
    });
    
    // Audio answer checking
    checkAudioBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const answer = input.value.toLowerCase().trim();
            const correct = 'i went to school yesterday';
            
            if (answer.includes('went') && answer.includes('school')) {
                this.innerHTML = '<i class="fas fa-check"></i> Benar!';
                this.style.background = '#10B981';
                showStep(4);
            } else {
                this.innerHTML = '<i class="fas fa-times"></i> Coba lagi!';
                this.style.background = '#EF4444';
                setTimeout(() => {
                    this.innerHTML = 'Cek Jawaban';
                    this.style.background = '';
                }, 2000);
            }
        });
    });
    
    // ========================================
    // QUIZ SYSTEM (FULLY INTERACTIVE)
    // ========================================
    const quizSubmitBtns = document.querySelectorAll('.quiz-submit');
    const quizQuestions = document.querySelectorAll('.quiz-question');
    const quizResult = document.querySelector('.quiz-result');
    const finalScoreEl = document.getElementById('finalScore');
    
    quizSubmitBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.closest('.quiz-question');
            const questionNum = question.dataset.question;
            let isCorrect = false;
            
            if (questionNum === '1') {
                const selected = document.querySelector('input[name="q1"]:checked');
                isCorrect = selected && selected.value === quizAnswers.q1;
            } else if (questionNum === '2') {
                const input = question.querySelector('.quiz-fill');
                isCorrect = input.value.toLowerCase().trim() === quizAnswers.q2;
            }
            
            // Show feedback
            if (isCorrect) {
                question.innerHTML += '<div class="feedback correct"><i class="fas fa-check"></i> Benar!</div>';
                quizScore++;
            } else {
                question.innerHTML += '<div class="feedback wrong"><i class="fas fa-times"></i> Jawaban: ' + 
                                   (questionNum === '1' ? 'went' : 'ate') + '</div>';
            }
            
            // Next question or show result
            const nextQ = parseInt(questionNum) + 1;
            if (nextQ > totalQuestions) {
                showQuizResult();
            } else {
                document.querySelector(`[data-question="${nextQ}"]`).classList.add('active');
            }
        });
    });
    
    function showQuizResult() {
        quizQuestions.forEach(q => q.classList.remove('active'));
        quizResult.classList.add('active');
        finalScoreEl.textContent = quizScore;
        
        // Update progress
        if (quizScore >= 2) {
            showStep(5);
        }
    }
    
    // Quiz restart
    document.querySelector('.quiz-restart').addEventListener('click', function() {
        quizScore = 0;
        quizResult.classList.remove('active');
        document.querySelector('[data-question="1"]').classList.add('active');
        document.querySelectorAll('.quiz-question').forEach(q => {
            q.innerHTML = q.dataset.question === '1' ? 
                `<h3>Q1: She ___ to the market yesterday.</h3>
                 <div class="quiz-options">
                     <label><input type="radio" name="q1" value="a"> go</label>
                     <label><input type="radio" name="q1" value="b"> goes</label>
                     <label><input type="radio" name="q1" value="c"> went</label>
                     <label><input type="radio" name="q1" value="d"> going</label>
                 </div>
                 <button class="quiz-submit">Submit Jawaban</button>` :
                `<h3>Q2: Fill the blank: I ___ (eat) pizza last night.</h3>
                 <input type="text" class="quiz-fill" placeholder="verb bentuk 2">
                 <button class="quiz-submit">Submit Jawaban</button>`;
        });
    });
    
    // ========================================
    // VOCABULARY AUDIO
    // ========================================
    document.querySelectorAll('.audio-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const audio = new Audio(audioSamples.vocab1);
            audio.play();
        });
    });
    
    // ========================================
    // COMPLETE MODAL
    // ========================================
    const completeModal = document.getElementById('completeModal');
    
    function showCompleteModal() {
        completeModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    document.getElementById('completeLesson').addEventListener('click', function() {
        // Simulate API call
        setTimeout(() => {
            completeModal.classList.remove('active');
            document.body.style.overflow = '';
            alert('✅ Lesson selesai! +150 XP\nRedirect ke dashboard...');
            window.location.href = 'dashboard.html';
        }, 500);
    });
    
    document.getElementById('reviewLesson').addEventListener('click', function() {
        completeModal.classList.remove('active');
        document.body.style.overflow = '';
        showStep(1);
    });
    
    // Close modal on outside click
    completeModal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // ========================================
    // INITIALIZE
    // ========================================
    updateProgressCircle(1);
    
    // Auto advance demo (optional)
    // setTimeout(() => showStep(2), 5000);
});