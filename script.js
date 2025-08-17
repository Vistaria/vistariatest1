document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('slider');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    let currentIndex = 0;
    const cardWidth = cards[0].offsetWidth + 20; // Including gap
    
    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
    
    function nextSlide() {
        if (currentIndex < cards.length - 1) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateSlider();
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = cards.length - 1;
        }
        updateSlider();
    }
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Optional: Auto-slide every 2 seconds
    let slideInterval = setInterval(nextSlide, 2000);
    
    // Pause auto-slide on hover
    slider.parentElement.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    slider.parentElement.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 2000);
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        cardWidth = cards[0].offsetWidth + 20;
        updateSlider();
    });
});
// Initialize WhatsApp button with business branding
document.addEventListener('DOMContentLoaded', function() {
    const whatsappButton = document.getElementById('whatsappButton');
    
    // Replace with your WhatsApp Business number (with country code)
    const phoneNumber = '+94769028900'; // Format: 15551234567
    
    // Customize your default message
    const message = 'Hello! I have a question about your services.';
    
    // Create WhatsApp Business URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Set the link
    whatsappButton.href = whatsappUrl;
});