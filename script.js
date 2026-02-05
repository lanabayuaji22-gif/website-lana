// script.js
// Typing animation for home section
const typingTexts = [
    "Software Engineering",
    "Network Engineering",
    "Design Grafis",
    "Shell Script"
];

let currentIndex = 0;
const typingElement = document.querySelector('.home .typing-text span');
const kesanElement = document.querySelectorAll('.home .typing-text')[1].querySelector('span');

function typeText(text, element, callback) {
    let i = 0;
    element.textContent = '';
    const interval = setInterval(() => {
        element.textContent += text[i];
        i++;
        if (i === text.length) {
            clearInterval(interval);
            setTimeout(() => {
                eraseText(text, element, callback);
            }, 2000);
        }
    }, 100);
}

function eraseText(text, element, callback) {
    let i = text.length;
    const interval = setInterval(() => {
        element.textContent = text.substring(0, i - 1);
        i--;
        if (i === 0) {
            clearInterval(interval);
            callback();
        }
    }, 50);
}

function startTyping() {
    typeText(typingTexts[currentIndex], typingElement, () => {
        currentIndex = (currentIndex + 1) % typingTexts.length;
        startTyping();
    });
}

startTyping();

// Kesan typing (static for now, or add more if needed)
kesanElement.textContent = "Kesan";

// Scroll animation
const sections = document.querySelectorAll('section');
const skillItems = document.querySelectorAll('.skill-item');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    observer.observe(section);
});

// Staggered animation for skill items
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            skillItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('visible');
                }, index * 200); // Delay 200ms per item
            });
        }
    });
}, { threshold: 0.1 });

skillsObserver.observe(document.querySelector('.skills'));