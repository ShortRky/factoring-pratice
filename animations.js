// ========================================
// JUJUTSU KAISEN: CURSED FACTORING ACADEMY
// Animation Functions
// ========================================

/**
 * Creates particle effects at the given element's position
 * @param {HTMLElement} element - The element to create particles at
 * @param {boolean} isSuccess - Whether this is a success or failure animation
 */
function createParticles(element, isSuccess) {
    const container = document.getElementById('particles-container');
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const particleCount = 20;
    const colors = isSuccess 
        ? ['#27ae60', '#2ecc71', '#f1c40f', '#3498db']
        : ['#e74c3c', '#c0392b', '#8e44ad', '#9b59b6'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random direction and distance
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const distance = 100 + Math.random() * 150;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 50; // Bias upward
        
        // Set CSS custom properties for the animation
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        
        // Position the particle
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;
        
        // Random size
        const size = 5 + Math.random() * 10;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random color from the palette
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 ${size}px ${particle.style.backgroundColor}`;
        
        // Add to container
        container.appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

/**
 * Plays the success animation sequence
 */
function playSuccessAnimation() {
    const overlay = document.getElementById('feedback-overlay');
    const feedbackText = document.getElementById('feedback-text');
    
    // Set up the overlay
    overlay.classList.remove('hidden', 'failure');
    overlay.classList.add('success');
    
    // Set the text
    feedbackText.textContent = 'LIMITLESS!';
    feedbackText.className = 'success';
    
    // Create burst particles in the center
    createCenterParticles();
    
    // Hide after animation
    setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.classList.remove('success');
    }, 600);
}

/**
 * Plays the failure animation sequence
 */
function playFailureAnimation() {
    const overlay = document.getElementById('feedback-overlay');
    const feedbackText = document.getElementById('feedback-text');
    const body = document.body;
    
    // Set up the overlay
    overlay.classList.remove('hidden', 'success');
    overlay.classList.add('failure');
    
    // Set the text
    feedbackText.textContent = 'CURSED!';
    feedbackText.className = 'failure';
    
    // Add screen shake
    body.classList.add('screen-shake');
    
    // Hide after animation
    setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.classList.remove('failure');
        body.classList.remove('screen-shake');
    }, 600);
}

/**
 * Creates particles at the center of the screen for success
 */
function createCenterParticles() {
    const container = document.getElementById('particles-container');
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const colors = ['#27ae60', '#2ecc71', '#f1c40f', '#3498db', '#9b59b6'];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const angle = (Math.PI * 2 * i) / 30;
        const distance = 150 + Math.random() * 200;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;
        
        const size = 8 + Math.random() * 12;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 ${size}px ${particle.style.backgroundColor}`;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

/**
 * Plays the domain expansion animation for page transitions
 */
function playDomainExpansion() {
    const overlay = document.getElementById('domain-overlay');
    const body = document.body;
    
    // Add domain expansion effect
    overlay.classList.add('active');
    body.classList.add('domain-expand');
    
    // Remove after animation
    setTimeout(() => {
        overlay.classList.remove('active');
        body.classList.remove('domain-expand');
    }, 1000);
}

/**
 * Creates a ripple effect from the center of the screen
 */
function createDomainRipple() {
    const overlay = document.getElementById('domain-overlay');
    
    overlay.classList.add('active');
    
    setTimeout(() => {
        overlay.classList.remove('active');
    }, 1000);
}

/**
 * Animates the score element when points are added
 */
function animateScore(element) {
    element.classList.add('animate');
    
    setTimeout(() => {
        element.classList.remove('animate');
    }, 500);
}

/**
 * Creates floating cursed spirit particles in the background
 */
function createFloatingSpirits() {
    const container = document.getElementById('particles-container');
    const colors = ['#e94560', '#9b59b6', '#3498db'];
    
    for (let i = 0; i < 10; i++) {
        const spirit = document.createElement('div');
        spirit.className = 'cursed-spirit-particle';
        
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 50;
        
        spirit.style.position = 'absolute';
        spirit.style.left = `${startX}px`;
        spirit.style.top = `${startY}px`;
        spirit.style.width = '20px';
        spirit.style.height = '20px';
        spirit.style.borderRadius = '50%';
        spirit.style.background = `radial-gradient(circle, ${colors[i % colors.length]}88 0%, transparent 70%)`;
        spirit.style.pointerEvents = 'none';
        
        // Animate upward
        const duration = 5 + Math.random() * 5;
        const delay = Math.random() * 5;
        
        spirit.animate([
            { transform: 'translateY(0) scale(1)', opacity: 0.3 },
            { transform: `translateY(-${window.innerHeight + 100}px) scale(0.5)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            delay: delay * 1000,
            iterations: Infinity
        });
        
        container.appendChild(spirit);
    }
}

/**
 * Creates an explosion effect at the given coordinates
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @param {string} color - Color of the explosion
 */
function createExplosion(x, y, color = '#e94560') {
    const container = document.getElementById('particles-container');
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = 50 + Math.random() * 80;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        
        const size = 6 + Math.random() * 8;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.boxShadow = `0 0 ${size}px ${color}`;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
}

/**
 * Initializes background effects
 */
function initBackgroundEffects() {
    // Add some initial cursed spirits to the landing page
    const landingPage = document.getElementById('landing-page');
    if (landingPage && !landingPage.classList.contains('hidden')) {
        createFloatingSpirits();
    }
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        playSuccessAnimation,
        playFailureAnimation,
        playDomainExpansion,
        createParticles,
        createExplosion,
        animateScore,
        createFloatingSpirits
    };
}
