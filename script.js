// --- SETTING TANGGAL DI SINI ---
const jadianDate = new Date('2023-01-01'); // Format: YYYY-MM-DD

function updateTimer() {
    const now = new Date();
    const diff = now - jadianDate;
    
    // Check if future date (just in case)
    if (diff < 0) {
        document.getElementById('timer').innerText = "Coming Soon";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('timer').innerText = 
        `${days} Days, ${hours} Hours, ${minutes} Mins, ${seconds} Secs`;
}
// Start timer immediately
updateTimer();
setInterval(updateTimer, 1000);

// Interaction
const btn = document.getElementById('btn-valentine');
const music = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle-btn'); // Will add this ID in HTML

if (btn) {
    btn.addEventListener('click', () => {
        btn.innerText = "YAY! Love you! 💖";
        btn.style.background = "#ff477e"; // Ganti warna jadi lebih gelap pas diklik
        
        // Confetti Cannon
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#ff0a54', '#ff477e', '#ff7096']
                });
                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#ff0a54', '#ff477e', '#ff7096']
                });
            }

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        // Play Music
        if (music) {
            music.play().catch(e => console.log("Audio play blocked by browser: ", e));
        }
    });
}

function toggleMusic() {
    if (!music) return;
    
    if(music.paused) {
        music.play().then(() => {
            // Optional: visual feedback
        }).catch(e => console.error("Play failed:", e));
    } else {
        music.pause();
    }
}

if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
}

// Background Hearts
function createFloatingHeart() {
    const container = document.getElementById('hearts-container');
    if (!container) return;

    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-20px';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    // Animation name 'floatUp' must match CSS
    heart.style.animation = `floatUp ${Math.random() * 3 + 5}s linear`;
    
    container.appendChild(heart);

    setTimeout(() => { heart.remove() }, 8000);
}

// Start hearts loop
setInterval(createFloatingHeart, 500);

// Romantic Messages Rotator
const messages = [
    "You are my favorite notification 💖",
    "Every moment with you is a gift 🎁",
    "My heart beats only for you 💓",
    "You are the best thing that ever happened to me ✨",
    "I love you more than words can say 🌹",
    "You complete my world 🌎",
    "Forever isn't long enough with you ⏳",
    "Your smile is my favorite view 😍",
    "Loving you is as easy as breathing 💨",
    "You are my sun, my moon, and all my stars 🌟"
];

const messageElement = document.getElementById('romantic-messages');
if (messageElement) {
    let messageIndex = 0;

    function changeMessage() {
        messageElement.classList.add('fade-out');
        setTimeout(() => {
            messageIndex = (messageIndex + 1) % messages.length;
            messageElement.innerText = messages[messageIndex];
            messageElement.classList.remove('fade-out');
        }, 500); // Wait for fade out to complete
    }

    setInterval(changeMessage, 4000); // Change every 4 seconds
}
