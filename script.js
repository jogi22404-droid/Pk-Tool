// script.js
document.addEventListener('DOMContentLoaded', function() {

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            } else {
                window.location.href = this.getAttribute('href');
            }
        });
    });


    // ✅ Portfolio images → pricing page redirect
    const portfolioLinks = document.querySelectorAll('.portfolio-item a');
    portfolioLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = "pricing.html";
        });
    });


    // Fade-in animation
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));


    // ✅ Order form WhatsApp message sending (FINAL FIXED)
    const orderForm = document.getElementById('orderForm');

    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const title = document.getElementById('title')?.value.trim();
            const style = document.getElementById('style')?.value.trim();
            const pricing = document.getElementById('pricing')?.value.trim();   // ✅ Fixed
            const instructions = document.getElementById('instructions')?.value.trim();

            // ✅ Required fields check
            if (!title || !style || !pricing) {
                alert("Please fill in all required fields.");
                return;
            }

            // ✅ WhatsApp message final version
            const message =
                "Hello! I want a thumbnail.%0A" +
                "Title: " + encodeURIComponent(title) + "%0A" +
                "Style: " + encodeURIComponent(style) + "%0A" +
                "Pricing: " + encodeURIComponent(pricing) + "%0A" +
                "Instructions: " + encodeURIComponent(instructions);

            // ✅ WhatsApp link open
            const whatsappUrl = "https://wa.me/919587334371?text=" + message;
            window.open(whatsappUrl, "_blank");
        });
    }

});
