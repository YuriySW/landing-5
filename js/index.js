document.addEventListener('DOMContentLoaded', function () {
  // Mobile Navigation
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const body = document.body;

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      navList.classList.toggle('active');
      body.classList.toggle('menu-open');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navList.contains(e.target)) {
        navToggle.classList.remove('active');
        navList.classList.remove('active');
        body.classList.remove('menu-open');
      }
    });
  }

  // FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', function () {
      this.classList.toggle('active');
      const answer = this.nextElementSibling;

      if (this.classList.contains('active')) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = 0;
      }

      // Close other open FAQs
      faqQuestions.forEach((item) => {
        if (item !== question && item.classList.contains('active')) {
          item.classList.remove('active');
          item.nextElementSibling.style.maxHeight = 0;
        }
      });
    });
  });

  // Testimonial Slider
  const sliderContainer = document.querySelector('.testimonial-slider');
  if (sliderContainer) {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentIndex = 0;

    // Create dots
    testimonials.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToTestimonial(index));
      dots.appendChild(dot);
    });

    function updateTestimonial() {
      testimonials.forEach((testimonial, index) => {
        testimonial.classList.toggle('active', index === currentIndex);
      });

      const dotElements = document.querySelectorAll('.dot');
      dotElements.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }

    function goToTestimonial(index) {
      currentIndex = index;
      updateTestimonial();
    }

    function nextTestimonial() {
      currentIndex = (currentIndex + 1) % testimonials.length;
      updateTestimonial();
    }

    function prevTestimonial() {
      currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
      updateTestimonial();
    }

    prevBtn.addEventListener('click', prevTestimonial);
    nextBtn.addEventListener('click', nextTestimonial);

    // Auto-rotate testimonials
    let testimonialInterval = setInterval(nextTestimonial, 5000);

    // Pause on hover

    sliderContainer.addEventListener('mouseenter', () => {
      clearInterval(testimonialInterval);
    });

    sliderContainer.addEventListener('mouseleave', () => {
      testimonialInterval = setInterval(nextTestimonial, 5000);
    });
  }
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });

        // Close mobile menu if open
        if (navList.classList.contains('active')) {
          navToggle.classList.remove('active');
          navList.classList.remove('active');
          body.classList.remove('menu-open');
        }
      }
    });
  });

  // Animation on scroll
  function animateOnScroll() {
    const elements = document.querySelectorAll(
      '.hero-content, .hero-image, .product-card, .material-card, .service-card'
    );

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;

      if (elementPosition < screenPosition) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  }

  // Set initial state for animated elements
  const animatedElements = document.querySelectorAll(
    '.hero-content, .hero-image, .product-card, .material-card, .service-card'
  );
  animatedElements.forEach((element) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run once on load
});
