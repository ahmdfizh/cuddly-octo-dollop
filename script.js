// Balloon Animation
class Balloon {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.radius = Math.random() * 15 + 10;
        this.color = this.getRandomPinkShade();
        this.velocityX = (Math.random() - 0.5) * 2;
        this.velocityY = -(Math.random() * 2 + 1);
        this.wobble = Math.random() * 0.02;
    }

    getRandomPinkShade() {
        const pinkShades = ['#ff1493', '#ff69b4', '#ffb3d9', '#ffd6e8', '#ff6eb4', '#ff85c1'];
        return pinkShades[Math.floor(Math.random() * pinkShades.length)];
    }

    update() {
        this.x += this.velocityX + Math.sin(this.y * 0.01) * this.wobble;
        this.y += this.velocityY;
    }

    draw(ctx) {
        // Draw balloon
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(this.x - this.radius / 3, this.y - this.radius / 3, this.radius / 3, 0, Math.PI * 2);
        ctx.fill();

        // Draw string
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + this.radius);
        ctx.lineTo(this.x, this.y + this.radius + 40);
        ctx.stroke();
    }

    isOffScreen() {
        return this.y + this.radius < 0;
    }
}

// Canvas Setup
const canvas = document.getElementById('balloonCanvas');
const ctx = canvas.getContext('2d');
let balloons = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function animateBalloons() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Remove off-screen balloons
    balloons = balloons.filter(balloon => !balloon.isOffScreen());

    // Update and draw balloons
    balloons.forEach(balloon => {
        balloon.update();
        balloon.draw(ctx);
    });

    // Add new balloon randomly
    if (Math.random() < 0.05 && balloons.length < 15) {
        balloons.push(new Balloon(canvas));
    }

    requestAnimationFrame(animateBalloons);
}

// Confetti Effect
function createConfetti() {
    const confettiPieces = [];
    const colors = ['#ff1493', '#ff69b4', '#ffb3d9', '#ffd6e8', '#ff6eb4'];

    for (let i = 0; i < 50; i++) {
        confettiPieces.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10 - 5,
            angle: Math.random() * Math.PI * 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 1
        });
    }

    function drawConfetti() {
        confettiPieces.forEach((piece, index) => {
            piece.x += piece.vx;
            piece.y += piece.vy;
            piece.vy += 0.2; // gravity
            piece.angle += 0.1;
            piece.life -= 0.015;

            if (piece.life <= 0) {
                confettiPieces.splice(index, 1);
                return;
            }

            ctx.save();
            ctx.globalAlpha = piece.life;
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.angle);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-2, -2, 4, 4);
            ctx.restore();
        });

        if (confettiPieces.length > 0) {
            requestAnimationFrame(drawConfetti);
        }
    }

    drawConfetti();
}

function triggerConfetti() {
    // Create multiple bursts
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 200);
    }

    // Add balloons on click
    for (let i = 0; i < 5; i++) {
        balloons.push(new Balloon(canvas));
    }

    // Show message
    showMessage();
}

function showMessage() {
    const messages = [
        '🎉 Selamat! 🎉',
        '✨ Indah seperti dirimu! ✨',
        '💕 Bahagia selalu untukmu! 💕',
        '🌟 Bersinar terang! 🌟',
        '🎂 Nikmati hari spesialmu! 🎂'
    ];

    const message = messages[Math.floor(Math.random() * messages.length)];
    const msgElement = document.createElement('div');
    msgElement.textContent = message;
    msgElement.style.cssText = `
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        font-weight: bold;
        color: #ff1493;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        z-index: 100;
        animation: popupMessage 1s ease-out forwards;
        pointer-events: none;
    `;

    document.body.appendChild(msgElement);

    setTimeout(() => {
        msgElement.remove();
    }, 1000);
}

// Music Control
function playMusic() {
    const audio = document.getElementById('birthdayAudio');
    if (audio.paused) {
        audio.play().catch(err => {
            console.log('Audio playback error:', err);
            // Fallback: Show message
            alert('🎵 Happy Birthday to Nuney! 🎵');
        });
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}

// Add animation for popup message
const style = document.createElement('style');
style.textContent = `
    @keyframes popupMessage {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;
document.head.appendChild(style);

// Initialize
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateBalloons();

// Auto-create balloons periodically
setInterval(() => {
    if (Math.random() < 0.3 && balloons.length < 20) {
        balloons.push(new Balloon(canvas));
    }
}, 1000);