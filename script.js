/**
 * Eman Ashraf — UI/UX Designer Portfolio
 * Main JavaScript File
 */

(function () {
  'use strict';

  /* ============================================
     DOM Elements
     ============================================ */
  const loader = document.getElementById('loader');
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const backToTop = document.getElementById('backToTop');
  const lightModeBtn = document.getElementById('lightModeBtn');
  const darkModeBtn = document.getElementById('darkModeBtn');
  const typingText = document.getElementById('typingText');
  const cursorDot = document.getElementById('cursorDot');
  const cursorOutline = document.getElementById('cursorOutline');
  const particlesCanvas = document.getElementById('particlesCanvas');
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  const testimonialDots = document.querySelectorAll('#testimonialDots .dot');
  const skillCards = document.querySelectorAll('.skill-card, .tool-card');
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const hoverElements = document.querySelectorAll('a, button, .btn, .glass-card, .nav-link');

  /* ============================================
     Loading Screen
     ============================================ */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
      }, 2200);
    });
  }

  /* ============================================
     Typing Animation
     ============================================ */
  function initTypingAnimation() {
    const text = 'UI/UX Designer';
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 120;

    function type() {
      if (!isDeleting) {
        typingText.textContent = text.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === text.length) {
          isDeleting = true;
          typingSpeed = 2000;
        } else {
          typingSpeed = 120;
        }
      } else {
        typingText.textContent = text.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          typingSpeed = 500;
        } else {
          typingSpeed = 60;
        }
      }

      setTimeout(type, typingSpeed);
    }

    type();
  }

  /* ============================================
     Dark / Light Mode Toggle
     ============================================ */
  function initThemeToggle() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    lightModeBtn.addEventListener('click', () => setTheme('light'));
    darkModeBtn.addEventListener('click', () => setTheme('dark'));
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    lightModeBtn.classList.toggle('active', theme === 'light');
    darkModeBtn.classList.toggle('active', theme === 'dark');
  }

  /* ============================================
     Smooth Scrolling & Active Nav Links
     ============================================ */
  function initNavigation() {
    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
          navMenu.classList.remove('open');
          navToggle.classList.remove('active');
        }
      });
    });

    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
    });

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
      updateActiveNavLink();
      toggleBackToTop();
    });
  }

  function updateActiveNavLink() {
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
  }

  /* ============================================
     Back to Top Button
     ============================================ */
  function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }

  function initBackToTop() {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================
     Scroll Reveal (Intersection Observer)
     ============================================ */
  function initScrollReveal() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.15,
    };

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ============================================
     Animated Progress Bars (Counters)
     ============================================ */
  function initProgressBars() {
    const progressObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateProgress(entry.target);
            progressObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillCards.forEach((card) => progressObserver.observe(card));
  }

  function animateProgress(card) {
    const target = parseInt(card.dataset.progress, 10);
    const fill = card.querySelector('.progress-fill');
    const valueEl = card.querySelector('.progress-value');
    let current = 0;
    const duration = 1500;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(target * eased);

      fill.style.width = `${current}%`;
      valueEl.textContent = `${current}%`;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  /* ============================================
     Floating Burgundy Particles
     ============================================ */
  function initParticles() {
    const ctx = particlesCanvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
      particlesCanvas.width = window.innerWidth;
      particlesCanvas.height = window.innerHeight;
    }

    function createParticles() {
      const count = Math.floor((window.innerWidth * window.innerHeight) / 15000);
      particles = [];

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * particlesCanvas.width,
          y: Math.random() * particlesCanvas.height,
          radius: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: (Math.random() - 0.5) * 0.4,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(248, 187, 208, ${p.opacity})`
          : `rgba(128, 0, 32, ${p.opacity})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = particlesCanvas.width;
        if (p.x > particlesCanvas.width) p.x = 0;
        if (p.y < 0) p.y = particlesCanvas.height;
        if (p.y > particlesCanvas.height) p.y = 0;
      });

      animationId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', () => {
      cancelAnimationFrame(animationId);
      resize();
      createParticles();
      draw();
    });
  }

  /* ============================================
     Custom Cursor Hover Effects
     ============================================ */
  function initCustomCursor() {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function animateOutline() {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;
      requestAnimationFrame(animateOutline);
    }

    animateOutline();

    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });
  }

  /* ============================================
     Testimonials Auto-Slide
     ============================================ */
  function initTestimonialsSlider() {
    let currentSlide = 0;
    const totalSlides = testimonialDots.length;
    let autoSlideInterval;

    function goToSlide(index) {
      currentSlide = index;
      testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % totalSlides);
    }

    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }

    testimonialDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoSlide();
      });
    });

    startAutoSlide();
  }

  /* ============================================
     Download CV Placeholder
     ============================================ */
  function initDownloadCv() {
    const downloadBtn = document.getElementById('downloadCv');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('CV download will be available soon. Please contact Eman for a copy.');
      });
    }
  }

  /* ============================================
     Initialize All Features
     ============================================ */
  function init() {
    initLoader();
    initTypingAnimation();
    initThemeToggle();
    initNavigation();
    initBackToTop();
    initScrollReveal();
    initProgressBars();
    initParticles();
    initCustomCursor();
    initTestimonialsSlider();
    initDownloadCv();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
