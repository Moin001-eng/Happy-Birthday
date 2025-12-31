// Card flip functionality
document.getElementById('birthdayCard').addEventListener('click', function() {
    this.classList.toggle('flipped');
});

// Create confetti
function createConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#9932cc', '#ff69b4', '#ffb6c1', '#ffc0cb'];
    const confettiCount = 50;
    const container = document.querySelector('.floating-confetti');

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random confetti properties
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;

        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.left = `${left}%`;
        confetti.style.animationDuration = `${duration}s`;
        confetti.style.animationDelay = `${delay}s`;

        container.appendChild(confetti);
    }
}

// Initialize confetti on page load
createConfetti();

// Recreate confetti periodically
setInterval(function() {
    const container = document.querySelector('.floating-confetti');
    container.innerHTML = '';
    createConfetti();
}, 5000); // Recreate every 5 seconds