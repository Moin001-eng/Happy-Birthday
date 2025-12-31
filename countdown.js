// Get either the admin test date or the real target date
const targetDate = localStorage.getItem('adminTestDate') 
    ? new Date(localStorage.getItem('adminTestDate'))
    : new Date('2026-01-02T00:00:00+06:00');

function padNumber(number) {
    return number < 10 ? '0' + number : number;
}

function updateCountdown() {
    const currentDate = new Date();
    const difference = targetDate - currentDate;

    if (difference <= 0) {
        // If we've reached or passed the target date
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        
        // Show the continue button with animation
        const continueBtn = document.getElementById('continue-btn');
        continueBtn.style.display = 'inline-block';
        
        // Update the message
        document.querySelector('.message').textContent = 'Your special day is here! 🎉';
        
        clearInterval(timerInterval);
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = padNumber(hours);
    document.getElementById('minutes').textContent = padNumber(minutes);
    document.getElementById('seconds').textContent = padNumber(seconds);
}

// Update the countdown every second
const timerInterval = setInterval(updateCountdown, 1000);

// Initial call to prevent delay
updateCountdown();