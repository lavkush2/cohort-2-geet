// Confetti Effect
class Confetti {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 150;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle(x, y) {
        const colors = ['#ff6b9d', '#ff8fab', '#ffb3c6', '#ffd700', '#ff6b6b', '#4ecdc4', '#95e1d3'];
        return {
            x: x || Math.random() * this.canvas.width,
            y: y || -10,
            size: Math.random() * 8 + 4,
            speedX: (Math.random() - 0.5) * 2,
            speedY: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10
        };
    }
    
    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(this.createParticle());
        }
    }
    
    burst(x, y) {
        for (let i = 0; i < 50; i++) {
            this.particles.push(this.createParticle(x, y));
        }
    }
    
    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            p.x += p.speedX;
            p.y += p.speedY;
            p.rotation += p.rotationSpeed;
            
            // Add gravity
            p.speedY += 0.1;
            
            // Draw particle
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.rect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.fill();
            this.ctx.restore();
            
            // Remove particles that are off screen
            if (p.y > this.canvas.height + 20 || p.x < -20 || p.x > this.canvas.width + 20) {
                this.particles.splice(i, 1);
            }
        }
        
        // Keep particle count consistent
        while (this.particles.length < this.particleCount) {
            this.particles.push(this.createParticle());
        }
        
        requestAnimationFrame(() => this.update());
    }
}

// Initialize confetti
const confetti = new Confetti();
confetti.init();
confetti.update();

// Opening Screen
const openingScreen = document.getElementById('openingScreen');
const mainContent = document.getElementById('mainContent');

openingScreen.addEventListener('click', () => {
    openingScreen.classList.add('hidden');
    setTimeout(() => {
        mainContent.classList.add('show');
        confetti.burst(window.innerWidth / 2, window.innerHeight / 2);
    }, 500);
});

// Set Birthday Date
const today = new Date();
const options = { year: 'numeric', month: 'long', day: 'numeric' };
document.getElementById('birthdayDate').textContent = `Today is ${today.toLocaleDateString('en-US', options)} - Your Special Day! 🎉`;

// Countdown Timer (Set your target date here)
function updateCountdown() {
    // Set the date when you'll be together again (change this date)
    const targetDate = new Date('2024-12-31T00:00:00').getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    } else {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Interactive Buttons
const confettiBtn = document.getElementById('confettiBtn');
const heartBtn = document.getElementById('heartBtn');
const messageBtn = document.getElementById('messageBtn');

confettiBtn.addEventListener('click', () => {
    confetti.burst(window.innerWidth / 2, window.innerHeight / 2);
    confetti.burst(window.innerWidth / 4, window.innerHeight / 2);
    confetti.burst(window.innerWidth * 3 / 4, window.innerHeight / 2);
});

heartBtn.addEventListener('click', () => {
    createHeartParticles();
});

function createHeartParticles() {
    const hearts = ['💕', '💖', '💗', '💝', '💞', '💓', '💟'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

// Special Messages
const messages = [
    "You are the most beautiful person I know, inside and out! 💕",
    "Every day with you is a blessing. I'm so lucky to have you! 💖",
    "Your smile lights up my world, even from miles away! ✨",
    "I love you more than words can express! 💝",
    "You make every day special, but today is extra special because it's YOUR day! 🎂",
    "Distance means nothing when someone means everything! 💕",
    "You are my sunshine, my everything! 🌟",
    "Happy Birthday to the love of my life! 💖",
    "I'm sending you all my love, hugs, and kisses! 💋",
    "You deserve all the happiness in the world! 🎈"
];

const messageModal = document.getElementById('messageModal');
const modalMessage = document.getElementById('modalMessage');
const closeModal = document.getElementById('closeModal');

messageBtn.addEventListener('click', () => {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    modalMessage.textContent = randomMessage;
    messageModal.classList.add('show');
    confetti.burst(window.innerWidth / 2, window.innerHeight / 2);
});

closeModal.addEventListener('click', () => {
    messageModal.classList.remove('show');
});

messageModal.addEventListener('click', (e) => {
    if (e.target === messageModal) {
        messageModal.classList.remove('show');
    }
});

// Floating Hearts Animation
function createFloatingHeart() {
    const hearts = ['💕', '💖', '💗', '💝', '💞'];
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
    document.querySelector('.floating-hearts').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Create floating hearts periodically
setInterval(createFloatingHeart, 2000);

// Add click effect to wish cards
document.querySelectorAll('.wish-card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = '';
        }, 10);
        confetti.burst(
            card.getBoundingClientRect().left + card.offsetWidth / 2,
            card.getBoundingClientRect().top + card.offsetHeight / 2
        );
    });
});

// Smooth scroll for any anchor links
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

// Add sparkle effect on click
document.addEventListener('click', (e) => {
    if (e.target.closest('.surprise-btn') || e.target.closest('.wish-card')) {
        return;
    }
    
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.width = '10px';
    sparkle.style.height = '10px';
    sparkle.style.background = 'white';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.animation = 'sparkle 0.5s ease-out forwards';
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 500);
});

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(2) rotate(180deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'c' || e.key === 'C') {
        confetti.burst(window.innerWidth / 2, window.innerHeight / 2);
    }
    if (e.key === 'h' || e.key === 'H') {
        createHeartParticles();
    }
    if (e.key === 'm' || e.key === 'M') {
        messageBtn.click();
    }
});

console.log('%c💕 Happy Birthday! 💕', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cMade with love for someone special!', 'font-size: 14px; color: #667eea;');
