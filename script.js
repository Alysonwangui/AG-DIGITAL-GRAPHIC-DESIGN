const menuBtn = document.querySelector('.menu-btn');
  });
});

// Hero Button Interaction
const heroBtn = document.querySelector('.btn');

if (heroBtn) {
  heroBtn.addEventListener('click', () => {
    alert('Welcome to AG DIGITAL GRAPHICS!');
  });
}

// Contact Form Validation
const contactForm = document.querySelector('.contact form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();

    if (name === '' || email === '' || message === '') {
      alert('Please fill in all fields.');
      return;
    }

    if (!validateEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    alert('Message sent successfully!');
    contactForm.reset();
  });
}

// Email Validation Function
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Scroll Animation Effect
window.addEventListener('scroll', () => {
  const serviceBoxes = document.querySelectorAll('.service-box');

  serviceBoxes.forEach(box => {
    const boxTop = box.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (boxTop < windowHeight - 100) {
      box.classList.add('active');
    }
  });
});

// Dynamic Footer Year
const footerYear = document.querySelector('#year');

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

// Portfolio Image Click Effect
const portfolioImages = document.querySelectorAll('.portfolio-gallery img');

portfolioImages.forEach(image => {
  image.addEventListener('click', () => {
    image.classList.toggle('zoom');
  });
});

// Loading Animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  console.log('AG DIGITAL GRAPHICS Website Loaded Successfully');
});
