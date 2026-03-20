// Language toggle functionality
const langButtons = document.querySelectorAll('.lang-toggle-btn');
const translatableElements = document.querySelectorAll('[data-en][data-pt]');

// Initialize language (default: English)
let currentLanguage = localStorage.getItem('language') || 'en';

// Set initial active button
updateActiveButton();

// Add event listeners to language buttons
langButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentLanguage = button.getAttribute('data-lang');
    localStorage.setItem('language', currentLanguage);
    updateLanguage();
    updateActiveButton();
  });
});

// Update all translatable elements
function updateLanguage() {
  translatableElements.forEach(element => {
    const text = element.getAttribute(`data-${currentLanguage}`);
    if (text) {
      element.textContent = text;
    }
  });
}

// Update active button styling
function updateActiveButton() {
  langButtons.forEach(button => {
    if (button.getAttribute('data-lang') === currentLanguage) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}

// Apply initial language on page load
updateLanguage();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 0.6s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
