// Cardistry Website Interactive JavaScript

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    setupEventListeners();
    startBackgroundAnimations();
});

// Main initialization function
function initializeWebsite() {
    console.log('🎴 Cardistry Central initialized!');
    
    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Initialize card animations
    initializeCardAnimations();
    
    // Add parallax effect to hero cards
    setupParallaxEffect();
}

// Setup event listeners for interactive elements
function setupEventListeners() {
    // Add hover effects to trick cards
    document.querySelectorAll('.trick-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
        });
    });
    
    // Add click effects to demo cards
    document.querySelectorAll('.demo-card').forEach(card => {
        card.addEventListener('click', function() {
            createCardExplosion(this);
        });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case ' ':
                e.preventDefault();
                shuffleCards();
                break;
            case 'f':
                fanCards();
                break;
            case 's':
                springCards();
                break;
            case 'r':
                resetCards();
                break;
        }
    });
}

// Initialize card animations
function initializeCardAnimations() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
        // Add random tilt on load
        const randomTilt = (Math.random() - 0.5) * 20;
        card.style.transform = `rotate(${randomTilt}deg)`;
        
        // Add floating animation with random delay
        card.style.animationDelay = `${index * 0.2}s`;
        
        // Add click interaction
        card.addEventListener('click', function() {
            performCardFlip(this);
        });
    });
}

// Setup parallax effect for hero cards
function setupParallaxEffect() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const cards = document.querySelectorAll('.card');
        
        cards.forEach((card, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            card.style.transform = `translateY(${yPos}px) rotate(${index * 10}deg)`;
        });
    });
}

// Start background animations
function startBackgroundAnimations() {
    // Create floating card particles
    createFloatingCards();
    
    // Add pulsing effect to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.classList.add('pulse');
            setTimeout(() => {
                ctaButton.classList.remove('pulse');
            }, 2000);
        }, 5000);
    }
}

// Create floating card particles
function createFloatingCards() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingCard();
        }, i * 2000);
    }
}

function createFloatingCard() {
    const card = document.createElement('div');
    card.className = 'floating-card';
    card.innerHTML = ['♠', '♥', '♦', '♣'][Math.floor(Math.random() * 4)];
    
    card.style.cssText = `
        position: fixed;
        top: 100vh;
        left: ${Math.random() * 100}vw;
        font-size: ${20 + Math.random() * 20}px;
        color: rgba(255, 255, 255, 0.3);
        pointer-events: none;
        z-index: 1;
        animation: floatUp 10s linear infinite;
    `;
    
    document.body.appendChild(card);
    
    setTimeout(() => {
        card.remove();
    }, 10000);
}

// Add CSS for floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Interactive card demo functions
function shuffleCards() {
    const demoCards = document.querySelectorAll('.demo-card');
    const container = document.querySelector('.demo-cards');
    
    // Add shuffle animation
    container.style.animation = 'none';
    setTimeout(() => {
        container.style.animation = 'shuffle 1s ease-in-out';
    }, 10);
    
    // Randomize positions
    demoCards.forEach((card, index) => {
        setTimeout(() => {
            const randomDelay = Math.random() * 0.5;
            card.style.transform = `translateX(${(Math.random() - 0.5) * 200}px) rotate(${(Math.random() - 0.5) * 720}deg)`;
            card.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            setTimeout(() => {
                card.style.transform = 'translateX(0) rotate(0deg)';
            }, randomDelay * 1000);
        }, index * 100);
    });
    
    showNotification('🎴 Cards shuffled!');
}

function fanCards() {
    const demoCards = document.querySelectorAll('.demo-card');
    const container = document.querySelector('.demo-cards');
    
    container.style.transform = 'perspective(1000px)';
    
    demoCards.forEach((card, index) => {
        const angle = (index - 2) * 15;
        const radius = 100;
        const x = Math.sin(angle * Math.PI / 180) * radius;
        const z = Math.cos(angle * Math.PI / 180) * radius;
        
        setTimeout(() => {
            card.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${angle}deg)`;
            card.style.transition = 'all 0.6s ease-out';
        }, index * 100);
    });
    
    showNotification('🌪️ Perfect fan created!');
}

function springCards() {
    const demoCards = document.querySelectorAll('.demo-card');
    
    demoCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'translateY(-150px) rotateX(180deg)';
            card.style.transition = 'all 0.3s ease-out';
            
            setTimeout(() => {
                card.style.transform = 'translateY(0) rotateX(0deg)';
            }, 300);
        }, index * 50);
    });
    
    showNotification('🚀 Card spring executed!');
}

function resetCards() {
    const demoCards = document.querySelectorAll('.demo-card');
    const container = document.querySelector('.demo-cards');
    
    container.style.transform = '';
    
    demoCards.forEach((card, index) => {
        card.style.transform = '';
        card.style.transition = 'all 0.5s ease-out';
    });
    
    showNotification('🔄 Cards reset!');
}

// Card flip animation
function performCardFlip(card) {
    card.style.transform = 'rotateY(180deg) scale(1.2)';
    card.style.transition = 'all 0.6s ease-in-out';
    
    setTimeout(() => {
        card.style.transform = 'rotateY(0deg) scale(1)';
    }, 600);
    
    createCardTrail(card);
}

// Create card explosion effect
function createCardExplosion(card) {
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'explosion-particle';
        particle.innerHTML = '♠';
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 16px;
            color: #ff6b6b;
            pointer-events: none;
            z-index: 1000;
            animation: explode 1s ease-out forwards;
        `;
        
        const angle = (i / 8) * 360;
        const velocity = 100 + Math.random() * 100;
        
        particle.style.setProperty('--angle', `${angle}deg`);
        particle.style.setProperty('--velocity', `${velocity}px`);
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Add explosion animation CSS
const explosionStyle = document.createElement('style');
explosionStyle.textContent = `
    @keyframes explode {
        0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(calc(cos(var(--angle)) * var(--velocity)), calc(sin(var(--angle)) * var(--velocity))) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(explosionStyle);

// Create card trail effect
function createCardTrail(card) {
    const rect = card.getBoundingClientRect();
    const trailLength = 5;
    
    for (let i = 0; i < trailLength; i++) {
        const trail = document.createElement('div');
        trail.className = 'card-trail';
        trail.innerHTML = '♠';
        trail.style.cssText = `
            position: fixed;
            left: ${rect.left}px;
            top: ${rect.top}px;
            font-size: ${24 - i * 2}px;
            color: rgba(255, 107, 107, ${1 - i * 0.2});
            pointer-events: none;
            z-index: 1000;
            animation: trailFade 0.5s ease-out forwards;
        `;
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 500);
    }
}

// Add trail animation CSS
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.5);
        }
    }
`;
document.head.appendChild(trailStyle);

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 1001;
        animation: slideIn 0.3s ease-out, slideOut 0.3s ease-out 2.7s forwards;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add notification animation CSS
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        0% {
            transform: translateX(100%);
            opacity: 0;
        }
        100% {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        0% {
            transform: translateX(0);
            opacity: 1;
        }
        100% {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Add shuffle animation CSS
const shuffleStyle = document.createElement('style');
shuffleStyle.textContent = `
    @keyframes shuffle {
        0%, 100% {
            transform: translateX(0);
        }
        25% {
            transform: translateX(-10px);
        }
        75% {
            transform: translateX(10px);
        }
    }
`;
document.head.appendChild(shuffleStyle);

// Community section interactive functions
function startChallenge() {
    showNotification('🎯 Challenge started! Good luck!');
    
    // Create challenge animation
    const challengeCards = document.querySelectorAll('.community-card');
    challengeCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'pulse 0.5s ease-in-out';
            setTimeout(() => {
                card.style.animation = '';
            }, 500);
        }, index * 200);
    });
}

function shareMove() {
    showNotification('📱 Share feature coming soon!');
    
    // Create sharing animation
    const shareButton = event.target;
    shareButton.style.transform = 'scale(1.1)';
    shareButton.style.background = '#4ecdc4';
    
    setTimeout(() => {
        shareButton.style.transform = 'scale(1)';
        shareButton.style.background = '#ff6b6b';
    }, 300);
}

function viewLeaderboard() {
    showNotification('🏆 Loading leaderboard...');
    
    // Create leaderboard animation
    const leaderboardCard = event.target.closest('.community-card');
    leaderboardCard.style.background = 'rgba(255, 255, 255, 0.3)';
    
    setTimeout(() => {
        leaderboardCard.style.background = 'rgba(255, 255, 255, 0.1)';
    }, 1000);
}

// Start card demo function
function startCardDemo() {
    showNotification('🎬 Starting cardistry demo...');
    
    // Create a spectacular demo sequence
    setTimeout(() => shuffleCards(), 500);
    setTimeout(() => fanCards(), 2000);
    setTimeout(() => springCards(), 4000);
    setTimeout(() => resetCards(), 6000);
    
    // Add special effects
    const heroCards = document.querySelectorAll('.card');
    heroCards.forEach((card, index) => {
        setTimeout(() => {
            performCardFlip(card);
        }, index * 200);
    });
}

// Add scroll-triggered animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Add fadeInUp animation CSS
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeInUp {
        0% {
            opacity: 0;
            transform: translateY(30px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    section {
        opacity: 0;
        transform: translateY(30px);
    }
`;
document.head.appendChild(fadeInStyle);

// Initialize scroll animations
setupScrollAnimations();

// Add mouse follow effect for cards
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.card');
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        
        const deltaX = mouseX - cardCenterX;
        const deltaY = mouseY - cardCenterY;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = 200;
        
        if (distance < maxDistance) {
            const intensity = (maxDistance - distance) / maxDistance;
            const moveX = deltaX * intensity * 0.1;
            const moveY = deltaY * intensity * 0.1;
            
            card.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${moveX * 0.1}deg)`;
        }
    });
});

// Add keyboard shortcuts info
function showKeyboardShortcuts() {
    const shortcuts = `
        🎴 Keyboard Shortcuts:
        Spacebar - Shuffle cards
        F - Fan cards
        S - Spring cards
        R - Reset cards
    `;
    
    showNotification(shortcuts);
}

// Show shortcuts on first visit
setTimeout(() => {
    showKeyboardShortcuts();
}, 3000);

// Sybil Cut Tutorial Functions
let currentStep = 1;
const totalSteps = 4;

function openSybilTutorial() {
    const modal = document.getElementById('sybilModal');
    modal.style.display = 'block';
    currentStep = 1;
    showStep(currentStep);
    showNotification('🎴 Opening Sybil Cut tutorial...');
    
    // Add entrance animation
    modal.style.animation = 'fadeIn 0.3s ease-out';
}

function closeSybilTutorial() {
    const modal = document.getElementById('sybilModal');
    modal.style.display = 'none';
    showNotification('🎴 Tutorial closed. Keep practicing!');
}

function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    const currentStepElement = document.querySelector(`[data-step="${stepNumber}"]`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    // Update button states
    const prevButton = document.querySelector('.prev-step');
    const nextButton = document.querySelector('.next-step');
    
    if (prevButton) {
        prevButton.disabled = stepNumber === 1;
    }
    
    if (nextButton) {
        nextButton.disabled = stepNumber === totalSteps;
        nextButton.textContent = stepNumber === totalSteps ? 'Complete!' : 'Next →';
    }
    
    // Add step-specific animations
    animateStepVisual(stepNumber);
}

function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
        
        // Add transition effect
        const stepElement = document.querySelector(`[data-step="${currentStep}"]`);
        if (stepElement) {
            stepElement.style.animation = 'slideInLeft 0.5s ease-out';
        }
        
        showNotification(`📖 Step ${currentStep} of ${totalSteps}`);
    } else {
        // Complete tutorial
        showNotification('🎉 Congratulations! You completed the Sybil Cut tutorial!');
        setTimeout(() => {
            closeSybilTutorial();
        }, 2000);
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
        
        // Add transition effect
        const stepElement = document.querySelector(`[data-step="${currentStep}"]`);
        if (stepElement) {
            stepElement.style.animation = 'slideInRight 0.5s ease-out';
        }
        
        showNotification(`📖 Step ${currentStep} of ${totalSteps}`);
    }
}

function animateStepVisual(stepNumber) {
    // Add specific animations for each step
    const stepElement = document.querySelector(`[data-step="${stepNumber}"]`);
    if (!stepElement) return;
    
    const visual = stepElement.querySelector('.step-visual');
    if (!visual) return;
    
    // Reset any existing animations
    visual.style.animation = 'none';
    
    setTimeout(() => {
        switch(stepNumber) {
            case 1:
                visual.style.animation = 'gripPulse 2s ease-in-out infinite';
                break;
            case 2:
                visual.style.animation = 'deckSplit 3s ease-in-out infinite';
                break;
            case 3:
                visual.style.animation = 'cascadeFlow 2s ease-in-out infinite';
                break;
            case 4:
                visual.style.animation = 'finalPulse 2s ease-in-out infinite';
                break;
        }
    }, 100);
}

function startPracticeMode() {
    showNotification('🎯 Practice Mode activated! Grab your deck and follow along!');
    
    // Create practice session
    const practiceSteps = [
        "Get your deck ready!",
        "Hold it diagonally with mechanics grip",
        "Create three equal packets",
        "Master the Sybil flow sequence",
        "Keep all packets moving smoothly",
        "Complete the complex sequence"
    ];
    
    let practiceStep = 0;
    const practiceInterval = setInterval(() => {
        if (practiceStep < practiceSteps.length) {
            showNotification(practiceSteps[practiceStep]);
            practiceStep++;
        } else {
            clearInterval(practiceInterval);
            showNotification('🏆 Great practice session! Keep it up!');
        }
    }, 3000);
    
    // Close modal after practice mode
    setTimeout(() => {
        closeSybilTutorial();
    }, practiceSteps.length * 3000 + 2000);
}

// Add slideInRight animation CSS
const slideInRightStyle = document.createElement('style');
slideInRightStyle.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(30px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(slideInRightStyle);

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('sybilModal');
    if (event.target === modal) {
        closeSybilTutorial();
    }
}

// Keyboard navigation for tutorial
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('sybilModal');
    if (modal.style.display === 'block') {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                previousStep();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextStep();
                break;
            case 'Escape':
                e.preventDefault();
                closeSybilTutorial();
                break;
            case ' ':
                e.preventDefault();
                nextStep();
                break;
        }
    }
});

// Add step-specific animation CSS
const stepAnimationStyle = document.createElement('style');
stepAnimationStyle.textContent = `
    @keyframes deckSplit {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1) rotate(5deg); }
    }
    
    @keyframes cascadeFlow {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(stepAnimationStyle);

console.log('🎴 Cardistry Central fully loaded! Try the keyboard shortcuts: Space, F, S, R');
console.log('🎯 Click on the Sybil Cut card to open the step-by-step tutorial!');

// =========================
// Card Spring Tutorial Logic
// =========================
let currentSpringStep = 1;
const totalSpringSteps = 4;

function openSpringTutorial() {
    const modal = document.getElementById('springModal');
    if (!modal) return;
    modal.style.display = 'block';
    currentSpringStep = 1;
    showSpringStep(currentSpringStep);
    showNotification('🚀 Opening Card Spring tutorial...');
}

function closeSpringTutorial() {
    const modal = document.getElementById('springModal');
    if (!modal) return;
    modal.style.display = 'none';
    showNotification('🚀 Tutorial closed. Keep practicing!');
}

function showSpringStep(stepNumber) {
    document.querySelectorAll('[data-spring-step]')?.forEach(step => step.classList.remove('active'));
    const el = document.querySelector(`[data-spring-step="${stepNumber}"]`);
    if (el) el.classList.add('active');

    const prev = document.querySelector('#springModal .prev-step');
    const next = document.querySelector('#springModal .next-step');
    if (prev) prev.disabled = stepNumber === 1;
    if (next) {
        next.disabled = stepNumber === totalSpringSteps;
        next.textContent = stepNumber === totalSpringSteps ? 'Complete!' : 'Next →';
    }
}

function nextSpringStep() {
    if (currentSpringStep < totalSpringSteps) {
        currentSpringStep++;
        showSpringStep(currentSpringStep);
        const stepEl = document.querySelector(`[data-spring-step="${currentSpringStep}"]`);
        if (stepEl) stepEl.style.animation = 'slideInLeft 0.5s ease-out';
        showNotification(`📖 Step ${currentSpringStep} of ${totalSpringSteps}`);
    } else {
        showNotification('🎉 Nice! You completed the Card Spring tutorial!');
        setTimeout(closeSpringTutorial, 1500);
    }
}

function previousSpringStep() {
    if (currentSpringStep > 1) {
        currentSpringStep--;
        showSpringStep(currentSpringStep);
        const stepEl = document.querySelector(`[data-spring-step="${currentSpringStep}"]`);
        if (stepEl) stepEl.style.animation = 'slideInRight 0.5s ease-out';
        showNotification(`📖 Step ${currentSpringStep} of ${totalSpringSteps}`);
    }
}

function startSpringPractice() {
    showNotification('🎯 Spring Practice Mode: short distance over a table.');
    const steps = [
        'Set spring grip on short edges',
        'Bow deck and build pressure',
        'Release slowly to send a short arc',
        'Catch gently, then repeat further apart'
    ];
    let i = 0;
    const iv = setInterval(() => {
        if (i < steps.length) {
            showNotification(steps[i++]);
        } else {
            clearInterval(iv);
            showNotification('🏆 Great! Increase distance gradually.');
        }
    }, 2500);
}

// Close spring modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('springModal');
    if (modal && e.target === modal) closeSpringTutorial();
});

// Keyboard navigation in spring modal
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('springModal');
    if (modal && modal.style.display === 'block') {
        switch(e.key) {
            case 'ArrowLeft': e.preventDefault(); previousSpringStep(); break;
            case 'ArrowRight': e.preventDefault(); nextSpringStep(); break;
            case 'Escape': e.preventDefault(); closeSpringTutorial(); break;
            case ' ': e.preventDefault(); nextSpringStep(); break;
        }
    }
});
