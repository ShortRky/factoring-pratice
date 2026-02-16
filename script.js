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
        
        // ========================================
        // Expert Level Problems
        // ========================================
        
        // Perfect Square Trinomials (a=1)
        { question: 'x² + 6x + 9', answer: '(x+3)(x+3)', factors: [3, 3], sum: 6, a: 1 },
        { question: 'x² + 8x + 16', answer: '(x+4)(x+4)', factors: [4, 4], sum: 8, a: 1 },
        { question: 'x² + 10x + 25', answer: '(x+5)(x+5)', factors: [5, 5], sum: 10, a: 1 },
        { question: 'x² + 12x + 36', answer: '(x+6)(x+6)', factors: [6, 6], sum: 12, a: 1 },
        { question: 'x² - 6x + 9', answer: '(x-3)(x-3)', factors: [-3, -3], sum: -6, a: 1 },
        { question: 'x² - 8x + 16', answer: '(x-4)(x-4)', factors: [-4, -4], sum: -8, a: 1 },
        { question: 'x² - 10x + 25', answer: '(x-5)(x-5)', factors: [-5, -5], sum: -10, a: 1 },
        
        // Perfect Square Trinomials (a>1)
        { question: '4x² + 12x + 9', answer: '(2x+3)(2x+3)', factors: [4, 6, 6, 9], sum: 12, a: 4 },
        { question: '4x² - 20x + 25', answer: '(2x-5)(2x-5)', factors: [4, -10, -10, 25], sum: -20, a: 4 },
        { question: '9x² + 12x + 4', answer: '(3x+2)(3x+2)', factors: [9, 6, 6, 4], sum: 12, a: 9 },
        { question: '9x² - 30x + 25', answer: '(3x-5)(3x-5)', factors: [9, -15, -15, 25], sum: -30, a: 9 },
        { question: '16x² + 8x + 1', answer: '(4x+1)(4x+1)', factors: [16, 4, 4, 1], sum: 8, a: 16 },
        { question: '16x² - 24x + 9', answer: '(4x-3)(4x-3)', factors: [16, -12, -12, 9], sum: -24, a: 16 },
        { question: '25x² + 20x + 4', answer: '(5x+2)(5x+2)', factors: [25, 10, 10, 4], sum: 20, a: 25 },
        { question: '25x² - 30x + 9', answer: '(5x-3)(5x-3)', factors: [25, -15, -15, 9], sum: -30, a: 25 },
        
        // Higher Coefficients (a=7, 8, 9, 10, 12)
        { question: '7x² + 13x + 6', answer: '(7x+6)(x+1)', factors: [7, 6, 1, 1], sum: 13, a: 7 },
        { question: '7x² - 13x + 6', answer: '(7x-6)(x-1)', factors: [7, -6, -1, -1], sum: -13, a: 7 },
        { question: '8x² + 14x + 3', answer: '(4x+1)(2x+3)', factors: [8, 12, 2, 3], sum: 14, a: 8 },
        { question: '8x² - 18x + 9', answer: '(4x-3)(2x-3)', factors: [8, -12, -6, -9], sum: -18, a: 8 },
        { question: '9x² + 15x + 4', answer: '(3x+1)(3x+4)', factors: [9, 3, 3, 4], sum: 15, a: 9 },
        { question: '9x² - 21x + 10', answer: '(3x-2)(3x-5)', factors: [9, -6, -9, -10], sum: -21, a: 9 },
        { question: '10x² + 17x + 3', answer: '(5x+1)(2x+3)', factors: [10, 15, 2, 3], sum: 17, a: 10 },
        { question: '10x² - 13x - 3', answer: '(5x+1)(2x-3)', factors: [10, -15, 2, -3], sum: -13, a: 10 },
        { question: '12x² + 5x - 2', answer: '(4x-1)(3x+2)', factors: [12, -8, 6, 2], sum: 5, a: 12 },
        { question: '12x² - 19x + 4', answer: '(4x-1)(3x-4)', factors: [12, -16, -3, -4], sum: -19, a: 12 },
        { question: '12x² + 16x + 5', answer: '(6x+5)(2x+1)', factors: [12, 10, 6, 5], sum: 16, a: 12 },
        
        // Very Large Coefficients
        { question: '15x² + 14x - 8', answer: '(5x-2)(3x+4)', factors: [15, -20, 6, -8], sum: 14, a: 15 },
        { question: '15x² - 23x + 8', answer: '(5x-8)(3x-1)', factors: [15, -40, -3, -8], sum: -23, a: 15 },
        { question: '18x² + 9x - 2', answer: '(6x-1)(3x+2)', factors: [18, -3, 6, 2], sum: 9, a: 18 },
        { question: '18x² - 21x + 5', answer: '(6x-5)(3x-1)', factors: [18, -30, -3, -5], sum: -21, a: 18 },
        { question: '20x² + 21x + 5', answer: '(5x+1)(4x+5)', factors: [20, 25, 4, 5], sum: 21, a: 20 },
        { question: '20x² - 13x - 15', answer: '(5x+3)(4x-5)', factors: [20, -25, 12, -15], sum: -13, a: 20 },
        
        // Difference of Squares with coefficients
        { question: '9x² - 16', answer: '(3x+4)(3x-4)', factors: [9, 12, -12, -16], sum: 0, a: 9 },
        { question: '25x² - 4', answer: '(5x+2)(5x-2)', factors: [25, 10, -10, -4], sum: 0, a: 25 },
        { question: '16x² - 49', answer: '(4x+7)(4x-7)', factors: [16, 28, -28, -49], sum: 0, a: 16 },
        { question: '36x² - 25', answer: '(6x+5)(6x-5)', factors: [36, 30, -30, -25], sum: 0, a: 36 },
        
        // Non-factorable Trinomials (Prime Quadratics)
        // These have discriminants that are not perfect squares
        { question: 'x² + x + 1', answer: 'prime', factors: [], sum: 1, a: 1 },
        { question: 'x² + x + 2', answer: 'prime', factors: [], sum: 1, a: 1 },
        { question: 'x² + 2x + 3', answer: 'prime', factors: [], sum: 2, a: 1 },
        { question: 'x² + 3x + 3', answer: 'prime', factors: [], sum: 3, a: 1 },
        { question: 'x² + 4x + 5', answer: 'prime', factors: [], sum: 4, a: 1 },
        { question: '2x² + 2x + 1', answer: 'prime', factors: [], sum: 2, a: 2 },
        { question: '3x² + 3x + 1', answer: 'prime', factors: [], sum: 3, a: 3 },
        { question: '5x² + 5x + 2', answer: 'prime', factors: [], sum: 5, a: 5 },
        { question: '2x² + 4x + 3', answer: 'prime', factors: [], sum: 4, a: 2 },
        { question: '3x² + 5x + 4', answer: 'prime', factors: [], sum: 5, a: 3 },
        { question: '4x² + 4x + 3', answer: 'prime', factors: [], sum: 4, a: 4 },
        { question: '6x² + 6x + 5', answer: 'prime', factors: [], sum: 6, a: 6 },
        { question: '7x² + 7x + 3', answer: 'prime', factors: [], sum: 7, a: 7 },
        { question: '5x² + 8x + 5', answer: 'prime', factors: [], sum: 8, a: 5 },
        { question: '8x² + 10x + 3', answer: 'prime', factors: [], sum: 10, a: 8 },
        { question: '7x² + 15x + 6', answer: 'prime', factors: [], sum: 15, a: 7 },
        { question: '9x² + 9x + 4', answer: 'prime', factors: [], sum: 9, a: 9 },
        { question: '10x² + 15x + 7', answer: 'prime', factors: [], sum: 15, a: 10 },
        { question: '11x² + 7x + 5', answer: 'prime', factors: [], sum: 7, a: 11 },
        { question: '12x² + 8x + 1', answer: 'prime', factors: [], sum: 8, a: 12 },
        
        // Larger non-factorable trinomials with larger coefficients
        { question: '12x² - 24x + 105', answer: 'prime', factors: [], sum: -24, a: 12 },
        { question: '8x² + 14x + 9', answer: 'prime', factors: [], sum: 14, a: 8 },
        { question: '6x² + 19x + 10', answer: 'prime', factors: [], sum: 19, a: 6 },
        { question: '15x² + 11x + 2', answer: 'prime', factors: [], sum: 11, a: 15 },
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
        return input.toLowerCase().replace(/\s+/g, '').replace(/notfactorable/g, 'prime').replace(/cannotbefactored/g, 'prime').replace(/notfactorable/g, 'prime');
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
        // Handle non-factorable (prime) trinomials
        if (problem.answer === 'prime') {
            const normalized = normalizeAnswer(userAnswer);
            return normalized === 'prime' || normalized === 'cannotfactor' || normalized === 'notfactorable' || normalized === 'notfactorable()';
        }
        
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
        
        // Format answer message - handle prime/non-factorable trinomials
        const answerDisplay = currentProblem.answer === 'prime' 
            ? 'Not factorable (prime quadratic)' 
            : currentProblem.answer;
        
        if (isInfinite) {
            infiniteFeedbackElement.textContent = 'Incorrect! The answer was: ' + answerDisplay;
            infiniteFeedbackElement.className = 'feedback-message incorrect';
            infiniteQuote.textContent = getRandomQuote('incorrect');
            infiniteQuote.classList.remove('hidden');
            playFailureAnimation();
            createParticles(infiniteAnswerInput, false);
        } else {
            feedbackElement.textContent = 'Incorrect! The answer was: ' + answerDisplay;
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
