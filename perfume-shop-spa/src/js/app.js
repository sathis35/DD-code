// This file contains JavaScript code for handling events, animations, and interactivity within the application.

document.addEventListener("DOMContentLoaded", function() {
    const productButtons = document.querySelectorAll('.product-button');
    
    productButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert(`You clicked on ${this.dataset.productName}`);
        });
    });

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s';
        });

        section.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});