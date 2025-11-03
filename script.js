// Create floating hearts animation
function createFloatingHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
    
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 800);

// Initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createFloatingHeart, i * 300);
}

// Handle forgive button click
const forgiveButton = document.getElementById('forgiveButton');
const responseMessage = document.getElementById('responseMessage');

forgiveButton.addEventListener('click', function() {
    // Hide the button
    forgiveButton.style.display = 'none';
    
    // Show the response message
    responseMessage.classList.add('show');
    
    // Create celebration hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(createFloatingHeart, i * 100);
    }
    
    // Change broken heart to whole heart in header
    const heartIcon = document.querySelector('.heart-icon');
    heartIcon.textContent = '❤️';
    
    // Add extra celebration effect
    setTimeout(() => {
        createConfetti();
    }, 500);
});

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#d63447', '#ffc371', '#ff9a9e', '#a8edea'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.opacity = '0.8';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            const fallDuration = Math.random() * 3 + 2;
            const fallDistance = window.innerHeight + 20;
            const horizontalMovement = (Math.random() - 0.5) * 200;
            
            confetti.animate([
                {
                    transform: 'translateY(0) translateX(0) rotate(0deg)',
                    opacity: 0.8
                },
                {
                    transform: `translateY(${fallDistance}px) translateX(${horizontalMovement}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: fallDuration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => {
                confetti.remove();
            }, fallDuration * 1000);
        }, i * 30);
    }
}

// Add smooth scroll behavior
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

// Add hover effect to message boxes
const messageBoxes = document.querySelectorAll('.message-box');
messageBoxes.forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});
