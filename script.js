// ========================================
// JUJUTSU KAISEN: CURSED FACTORING ACADEMY
// Main Game Logic
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // ========================================
    // DOM Elements - Sidebar
    // ========================================
    const sidebar = document.getElementById('sidebar');
    const toggleSidebarBtn = document.getElementById('toggle-sidebar');
    const modeChallengeBtn = document.getElementById('mode-challenge');
    const modeInfiniteBtn = document.getElementById('mode-infinite');
    const totalScoreElement = document.getElementById('total-score');
    const bestStreakElement = document.getElementById('best-streak');

    // ========================================
    // DOM Elements - Landing Page
    // ========================================
    const landingPage = document.getElementById('landing-page');
    const startButton = document.getElementById('start-button');

    // ========================================
    // DOM Elements - Practice Page
    // ========================================
    const practicePage = document.getElementById('practice-page');
    const problemElement = document.getElementById('problem');
    const answerInput = document.getElementById('answer');
    const submitButton = document.getElementById('submit-button');
    const feedbackElement = document.getElementById('feedback');
    const scoreElement = document.getElementById('score');
    const streakElement = document.getElementById('streak');
    const characterQuote = document.getElementById('character-quote');
    const modeIndicator = document.getElementById('mode-indicator');
    const progressBar = document.getElementById('progress-bar');

    // ========================================
    // DOM Elements - Summary Page
    // ========================================
    const summaryPage = document.getElementById('summary-page');
    const finalScoreElement = document.getElementById('final-score');
    const summaryMessage = document.getElementById('summary-message');
    const retryButton = document.getElementById('retry-button');
    const infiniteButton = document.getElementById('infinite-button');

    // ========================================
    // DOM Elements - Infinite Mode
    // ========================================
    const infinitePage = document.getElementById('infinite-page');
    const infiniteProblemElement = document.getElementById('infinite-problem');
    const infiniteAnswerInput = document.getElementById('infinite-answer');
    const infiniteSubmitButton = document.getElementById('infinite-submit');
    const infiniteFeedbackElement = document.getElementById('infinite-feedback');
    const infiniteScoreElement = document.getElementById('infinite-score');
    const infiniteQuote = document.getElementById('infinite-quote');

    // ========================================
    // Game State
    // ========================================
    let score = 0;
    let problemsAnswered = 0;
    let streak = 0;
    let bestStreak = 0;
    let currentStreak = 0;
    let currentProblem = {};
    let isInfiniteMode = false;
    let selectedMode = 'challenge'; // 'challenge' or 'infinite'
    const totalProblems = 10;

    // ========================================
    // Problem Database - Expanded with coefficients
    // ========================================
    const problems = [
        // Easy problems (a=1, positive coefficients)
        { question: 'x² + 7x + 12', answer: '(x+3)(x+4)', factors: [3, 4], sum: 7, a: 1 },
        { question: 'x² + 5x + 6', answer: '(x+2)(x+3)', factors: [2, 3], sum: 5, a: 1 },
        { question: 'x² + 6x + 8', answer: '(x+2)(x+4)', factors: [2, 4], sum: 6, a: 1 },
        { question: 'x² + 8x + 15', answer: '(x+3)(x+5)', factors: [3, 5], sum: 8, a: 1 },
        { question: 'x² + 9x + 20', answer: '(x+4)(x+5)', factors: [4, 5], sum: 9, a: 1 },
        { question: 'x² + 10x + 24', answer: '(x+4)(x+6)', factors: [4, 6], sum: 10, a: 1 },
        { question: 'x² + 11x + 28', answer: '(x+4)(x+7)', factors: [4, 7], sum: 11, a: 1 },
        { question: 'x² + 12x + 32', answer: '(x+4)(x+8)', factors: [4, 8], sum: 12, a: 1 },
        { question: 'x² + 13x + 36', answer: '(x+4)(x+9)', factors: [4, 9], sum: 13, a: 1 },
        { question: 'x² + 14x + 40', answer: '(x+4)(x+10)', factors: [4, 10], sum: 14, a: 1 },
        
        // Easy problems (a=1, larger coefficients)
        { question: 'x² + 5x + 4', answer: '(x+1)(x+4)', factors: [1, 4], sum: 5, a: 1 },
        { question: 'x² + 7x + 6', answer: '(x+1)(x+6)', factors: [1, 6], sum: 7, a: 1 },
        { question: 'x² + 8x + 7', answer: '(x+1)(x+7)', factors: [1, 7], sum: 8, a: 1 },
        { question: 'x² + 9x + 8', answer: '(x+1)(x+8)', factors: [1, 8], sum: 9, a: 1 },
        { question: 'x² + 10x + 9', answer: '(x+1)(x+9)', factors: [1, 9], sum: 10, a: 1 },
        
        // Negative coefficients (a=1)
        { question: 'x² - 5x + 6', answer: '(x-2)(x-3)', factors: [-2, -3], sum: -5, a: 1 },
        { question: 'x² - 7x + 12', answer: '(x-3)(x-4)', factors: [-3, -4], sum: -7, a: 1 },
        { question: 'x² - 8x + 15', answer: '(x-3)(x-5)', factors: [-3, -5], sum: -8, a: 1 },
        { question: 'x² - 9x + 20', answer: '(x-4)(x-5)', factors: [-4, -5], sum: -9, a: 1 },
        { question: 'x² - 6x + 8', answer: '(x-2)(x-4)', factors: [-2, -4], sum: -6, a: 1 },
        
        // Mixed signs (a=1)
        { question: 'x² + x - 6', answer: '(x+3)(x-2)', factors: [3, -2], sum: 1, a: 1 },
        { question: 'x² + 2x - 8', answer: '(x+4)(x-2)', factors: [4, -2], sum: 2, a: 1 },
        { question: 'x² + 3x - 10', answer: '(x+5)(x-2)', factors: [5, -2], sum: 3, a: 1 },
        { question: 'x² + 4x - 12', answer: '(x+6)(x-2)', factors: [6, -2], sum: 4, a: 1 },
        { question: 'x² + 5x - 14', answer: '(x+7)(x-2)', factors: [7, -2], sum: 5, a: 1 },
        { question: 'x² + 6x - 16', answer: '(x+8)(x-2)', factors: [8, -2], sum: 6, a: 1 },
        
        { question: 'x² - x - 6', answer: '(x+2)(x-3)', factors: [2, -3], sum: -1, a: 1 },
        { question: 'x² - 2x - 8', answer: '(x+2)(x-4)', factors: [2, -4], sum: -2, a: 1 },
        { question: 'x² - 3x - 10', answer: '(x+2)(x-5)', factors: [2, -5], sum: -3, a: 1 },
        { question: 'x² - 4x - 12', answer: '(x+2)(x-6)', factors: [2, -6], sum: -4, a: 1 },
        { question: 'x² - 5x - 14', answer: '(x+2)(x-7)', factors: [2, -7], sum: -5, a: 1 },

        // Medium difficulty (a=2)
        { question: '2x² + 7x + 3', answer: '(2x+1)(x+3)', factors: [2, 1, 1, 3], sum: 7, a: 2 },
        { question: '2x² + 5x + 3', answer: '(2x+3)(x+1)', factors: [2, 3, 1, 1], sum: 5, a: 2 },
        { question: '2x² + 3x - 2', answer: '(2x-1)(x+2)', factors: [2, -1, 1, 2], sum: 3, a: 2 },
        { question: '2x² - 5x + 3', answer: '(2x-3)(x-1)', factors: [2, -3, -1, -1], sum: -5, a: 2 },
        { question: '2x² - 7x + 3', answer: '(2x-1)(x-3)', factors: [2, -1, -1, -3], sum: -7, a: 2 },
        { question: '2x² + 9x + 4', answer: '(2x+1)(x+4)', factors: [2, 1, 1, 4], sum: 9, a: 2 },
        { question: '2x² + 11x + 5', answer: '(2x+1)(x+5)', factors: [2, 1, 1, 5], sum: 11, a: 2 },
        { question: '2x² + 13x + 6', answer: '(2x+3)(x+2)', factors: [2, 3, 1, 2], sum: 13, a: 2 },
        
        // Medium difficulty (a=3)
        { question: '3x² + 7x + 2', answer: '(3x+1)(x+2)', factors: [3, 1, 1, 2], sum: 7, a: 3 },
        { question: '3x² + 5x - 2', answer: '(3x-1)(x+2)', factors: [3, -1, 1, 2], sum: 5, a: 3 },
        { question: '3x² - 5x - 2', answer: '(3x+1)(x-2)', factors: [3, 1, 1, -2], sum: -5, a: 3 },
        { question: '3x² - 7x + 2', answer: '(3x-1)(x-2)', factors: [3, -1, -1, -2], sum: -7, a: 3 },
        { question: '3x² + 8x + 4', answer: '(3x+2)(x+2)', factors: [3, 2, 1, 2], sum: 8, a: 3 },
        { question: '3x² + 10x + 3', answer: '(3x+1)(x+3)', factors: [3, 1, 1, 3], sum: 10, a: 3 },
        { question: '3x² + 14x + 8', answer: '(3x+2)(x+4)', factors: [3, 2, 1, 4], sum: 14, a: 3 },
        
        // Harder (a=4, 5, 6)
        { question: '4x² + 4x + 1', answer: '(2x+1)(2x+1)', factors: [4, 2, 2, 1], sum: 4, a: 4 },
        { question: '4x² - 9', answer: '(2x+3)(2x-3)', factors: [4, 6, -6, -9], sum: 0, a: 4 },
        { question: '4x² - 1', answer: '(2x+1)(2x-1)', factors: [4, 2, -2, -1], sum: 0, a: 4 },
        { question: '4x² + 8x + 3', answer: '(2x+1)(2x+3)', factors: [4, 2, 2, 3], sum: 8, a: 4 },
        
        { question: '5x² + 8x - 4', answer: '(5x-2)(x+2)', factors: [5, -2, 1, 2], sum: 8, a: 5 },
        { question: '5x² - 13x + 6', answer: '(5x-3)(x-2)', factors: [5, -3, -1, -2], sum: -13, a: 5 },
        
        { question: '6x² + 5x - 4', answer: '(3x+4)(2x-1)', factors: [6, -3, 8, -4], sum: 5, a: 6 },
        { question: '6x² - 5x - 4', answer: '(3x-4)(2x+1)', factors: [6, 3, -8, -4], sum: -5, a: 6 },
        { question: '6x² + 11x + 3', answer: '(3x+1)(2x+3)', factors: [6, 3, 2, 3], sum: 11, a: 6 },
    ];

    // ========================================
    // Character Quotes
    // ========================================
    const quotes = {
        correct: [
            "Domain Expansion: Infinite Void!",
            "You're pretty strong!",
            "Cursed energy flowing perfectly!",
            "Excellent technique!",
            "That's a binding vow worth keeping!",
            "Your potential is... interesting.",
            "Flowing smoothly!",
            "Well done, sorcerer!",
            "The curse is lifted!",
            "Maximum power achieved!"
        ],
        incorrect: [
            "You need to train more!",
            "The curse is too strong...",
            "Your technique is lacking!",
            "Focus your cursed energy!",
            "Not quite... try again!",
            "The shikigami are confused!",
            "Your potential is wasted!",
            "Recover and try again!",
            "The domain is collapsing!",
            "You must focus harder!"
        ]
    };

    const summaryMessages = [
        { min: 0, max: 3, message: "The curses are too strong! Train more, sorcerer!" },
        { min: 4, max: 5, message: "Not bad! But you still have much to learn." },
        { min: 6, max: 7, message: "Good work! You're becoming a capable sorcerer." },
        { min: 8, max: 9, message: "Impressive! You're mastering the cursed arts." },
        { min: 10, max: 10, message: "You've mastered the cursed arts of factoring! Domain Expansion!" }
    ];

    // ========================================
    // Helper Functions
    // ========================================

    function getRandomProblem() {
        return problems[Math.floor(Math.random() * problems.length)];
    }

    function normalizeAnswer(input) {
        return input.toLowerCase().replace(/\s+/g, '');
    }

    function parseAnswer(input) {
        const normalized = normalizeAnswer(input);
        
        // Pattern 1: (ax+b)(cx+d) - like (2x+1)(x+3)
        const pattern1 = /\(([0-9]*)x([+-]\d+)\)\(([0-9]*)x([+-]\d+)\)/;
        const match1 = normalized.match(pattern1);
        
        if (match1) {
            const a1 = match1[1] === '' ? 1 : parseInt(match1[1]);
            const b1 = parseInt(match1[2]);
            const a2 = match1[3] === '' ? 1 : parseInt(match1[3]);
            const b2 = parseInt(match1[4]);
            return { 
                factors: [a1 * b1 + a2 * b2, a1 * b2 + a2 * b1], 
                a: a1 * a2,
                parsed: [a1, b1, a2, b2]
            };
        }
        
        // Pattern 2: (x+a)(x+b) - simple case
        const pattern2 = /\(x([+-]\d+)\)\(x([+-]\d+)\)/;
        const match2 = normalized.match(pattern2);
        
        if (match2) {
            const b1 = parseInt(match2[1]);
            const b2 = parseInt(match2[2]);
            return { 
                factors: [b1, b2], 
                a: 1,
                parsed: [1, b1, 1, b2]
            };
        }
        
        return null;
    }

    function checkAnswer(userAnswer, problem) {
        // First try exact match
        if (normalizeAnswer(userAnswer) === normalizeAnswer(problem.answer)) {
            return true;
        }
        
        // Try parsing the answer and check if it matches
        const parsed = parseAnswer(userAnswer);
        if (parsed && parsed.a === problem.a) {
            // Check if factors match (order doesn't matter)
            const factors = problem.factors;
            if (parsed.factors[0] === factors[factors.length - 2] + factors[factors.length - 1] || 
                parsed.factors[0] === factors[0] * factors[3] + factors[1] * factors[2]) {
                return true;
            }
            
            // For simple a=1 case
            if (problem.a === 1) {
                return (parsed.factors[0] === factors[0] && parsed.factors[1] === factors[1]) ||
                       (parsed.factors[0] === factors[1] && parsed.factors[1] === factors[0]);
            }
        }
        
        return false;
    }

    function getRandomQuote(type) {
        const quotesArray = quotes[type];
        return quotesArray[Math.floor(Math.random() * quotesArray.length)];
    }

    function getSummaryMessage(score) {
        for (const msg of summaryMessages) {
            if (score >= msg.min && score <= msg.max) {
                return msg.message;
            }
        }
        return "Practice makes perfect!";
    }

    function updateModeIndicator() {
        if (isInfiniteMode) {
            modeIndicator.textContent = 'Mode: Infinite';
        } else {
            modeIndicator.textContent = `Mode: Challenge (${problemsAnswered}/${totalProblems})`;
        }
    }

    function updateProgressBar() {
        if (!isInfiniteMode) {
            const progress = (problemsAnswered / totalProblems) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    function updateScoreDisplay(isInfinite = false) {
        if (isInfinite) {
            infiniteScoreElement.textContent = `Points: ${score}`;
        } else {
            scoreElement.textContent = `Cursed Points: ${score}`;
            // Animate score
            scoreElement.style.transform = 'scale(1.2)';
            scoreElement.style.color = '#27ae60';
            setTimeout(() => {
                scoreElement.style.transform = 'scale(1)';
                scoreElement.style.color = '#f39c12';
            }, 300);
        }
    }

    function updateStreakDisplay(isInfinite = false) {
        if (currentStreak > 1) {
            if (isInfinite) {
                // Update infinite streak display if needed
            } else {
                streakElement.textContent = `🔥 Streak: ${currentStreak}`;
                streakElement.classList.remove('hidden');
            }
        } else {
            streakElement.classList.add('hidden');
        }
        
        // Update best streak
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
            bestStreakElement.textContent = bestStreak;
        }
    }

    // ========================================
    // Sidebar Functions
    // ========================================

    function toggleSidebar() {
        sidebar.classList.toggle('open');
    }

    function selectMode(mode) {
        selectedMode = mode;
        
        // Update button states
        if (mode === 'challenge') {
            modeChallengeBtn.classList.add('active');
            modeInfiniteBtn.classList.remove('active');
        } else {
            modeChallengeBtn.classList.remove('active');
            modeInfiniteBtn.classList.add('active');
        }
    }

    // ========================================
    // Navigation Functions
    // ========================================

    function showPage(pageToShow) {
        landingPage.classList.add('hidden');
        practicePage.classList.add('hidden');
        summaryPage.classList.add('hidden');
        infinitePage.classList.add('hidden');
        
        pageToShow.classList.remove('hidden');
    }

    function startChallengeMode() {
        isInfiniteMode = false;
        score = 0;
        problemsAnswered = 0;
        currentStreak = 0;
        
        scoreElement.textContent = 'Cursed Points: 0';
        streakElement.classList.add('hidden');
        progressBar.style.width = '0%';
        updateModeIndicator();
        
        showPage(practicePage);
        generateNewProblem();
    }

    function startInfiniteMode() {
        isInfiniteMode = true;
        score = 0;
        currentStreak = 0;
        
        infiniteScoreElement.textContent = 'Points: 0';
        
        showPage(infinitePage);
        generateInfiniteProblem();
    }

    function showSummary() {
        finalScoreElement.textContent = `${score}/${totalProblems}`;
        summaryMessage.textContent = getSummaryMessage(score);
        
        // Update total score
        const currentTotal = parseInt(totalScoreElement.textContent) || 0;
        totalScoreElement.textContent = currentTotal + score;
        
        showPage(summaryPage);
    }

    // ========================================
    // Problem Generation
    // ========================================

    function generateNewProblem() {
        currentProblem = getRandomProblem();
        
        // Animate problem change
        const problemBox = document.querySelector('.problem-box');
        problemBox.style.animation = 'none';
        problemBox.offsetHeight;
        problemBox.style.animation = 'problem-appear 0.5s ease-out';
        
        problemElement.textContent = currentProblem.question;
        answerInput.value = '';
        feedbackElement.textContent = '';
        feedbackElement.className = 'feedback-message';
        characterQuote.classList.add('hidden');
        
        answerInput.focus();
    }

    function generateInfiniteProblem() {
        currentProblem = getRandomProblem();
        
        const problemBox = document.querySelector('#infinite-problem-container .problem-box');
        problemBox.style.animation = 'none';
        problemBox.offsetHeight;
        problemBox.style.animation = 'problem-appear 0.5s ease-out';
        
        infiniteProblemElement.textContent = currentProblem.question;
        infiniteAnswerInput.value = '';
        infiniteFeedbackElement.textContent = '';
        infiniteFeedbackElement.className = 'feedback-message';
        infiniteQuote.classList.add('hidden');
        
        infiniteAnswerInput.focus();
    }

    // ========================================
    // Answer Handling
    // ========================================

    function handleCorrectAnswer(isInfinite = false) {
        score++;
        currentStreak++;
        
        if (isInfinite) {
            updateScoreDisplay(true);
            infiniteFeedbackElement.textContent = 'Correct!';
            infiniteFeedbackElement.className = 'feedback-message correct';
            infiniteQuote.textContent = getRandomQuote('correct');
            infiniteQuote.classList.remove('hidden');
            playSuccessAnimation();
            createParticles(infiniteAnswerInput, true);
        } else {
            updateScoreDisplay(false);
            updateStreakDisplay(false);
            
            feedbackElement.textContent = 'Correct!';
            feedbackElement.className = 'feedback-message correct';
            characterQuote.textContent = getRandomQuote('correct');
            characterQuote.classList.remove('hidden');
            
            playSuccessAnimation();
            createParticles(answerInput, true);
        }
        
        problemsAnswered++;
        updateProgressBar();
        
        // Check if challenge mode is complete
        if (!isInfinite && problemsAnswered >= totalProblems) {
            setTimeout(showSummary, 1500);
        } else {
            setTimeout(() => {
                if (isInfinite) {
                    generateInfiniteProblem();
                } else {
                    generateNewProblem();
                }
            }, 1200);
        }
    }

    function handleIncorrectAnswer(isInfinite = false) {
        currentStreak = 0;
        
        if (isInfinite) {
            infiniteFeedbackElement.textContent = 'Incorrect! The answer was: ' + currentProblem.answer;
            infiniteFeedbackElement.className = 'feedback-message incorrect';
            infiniteQuote.textContent = getRandomQuote('incorrect');
            infiniteQuote.classList.remove('hidden');
            playFailureAnimation();
            createParticles(infiniteAnswerInput, false);
        } else {
            feedbackElement.textContent = 'Incorrect! The answer was: ' + currentProblem.answer;
            feedbackElement.className = 'feedback-message incorrect';
            characterQuote.textContent = getRandomQuote('incorrect');
            characterQuote.classList.remove('hidden');
            streakElement.classList.add('hidden');
            playFailureAnimation();
            createParticles(answerInput, false);
        }
        
        // Clear input but don't advance in infinite mode
        if (isInfinite) {
            setTimeout(generateInfiniteProblem, 2000);
        }
    }

    function handleSubmit(isInfinite = false) {
        const input = isInfinite ? infiniteAnswerInput : answerInput;
        const userAnswer = input.value.trim();
        
        if (!userAnswer) {
            return;
        }
        
        if (checkAnswer(userAnswer, currentProblem)) {
            handleCorrectAnswer(isInfinite);
        } else {
            handleIncorrectAnswer(isInfinite);
        }
    }

    // ========================================
    // Event Listeners
    // ========================================

    // Sidebar toggle
    toggleSidebarBtn.addEventListener('click', toggleSidebar);

    // Mode selection from sidebar
    modeChallengeBtn.addEventListener('click', () => {
        selectMode('challenge');
        toggleSidebar();
        startChallengeMode();
    });

    modeInfiniteBtn.addEventListener('click', () => {
        selectMode('infinite');
        toggleSidebar();
        startInfiniteMode();
    });

    // Landing page - Start button
    startButton.addEventListener('click', () => {
        playDomainExpansion();
        setTimeout(() => {
            if (selectedMode === 'challenge') {
                startChallengeMode();
            } else {
                startInfiniteMode();
            }
        }, 800);
    });

    // Practice page - Submit button
    submitButton.addEventListener('click', () => handleSubmit(false));

    // Practice page - Enter key
    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSubmit(false);
        }
    });

    // Summary page - Retry button
    retryButton.addEventListener('click', () => {
        playDomainExpansion();
        setTimeout(() => {
            startChallengeMode();
        }, 800);
    });

    // Summary page - Infinite mode button
    infiniteButton.addEventListener('click', () => {
        playDomainExpansion();
        setTimeout(() => {
            startInfiniteMode();
        }, 800);
    });

    // Infinite page - Submit button
    infiniteSubmitButton.addEventListener('click', () => handleSubmit(true));

    // Infinite page - Enter key
    infiniteAnswerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSubmit(true);
        }
    });
});
