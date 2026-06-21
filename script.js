/* ==========================================================================
   TEACH MI EDUCATION CLASSES - Interactive JavaScript Logic
   Location: Chalisgaon, Maharashtra
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. Navigation Menu (Mobile Hamburger & Scroll Effects)
  // ==========================================================================
  const header = document.querySelector('header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Add scroll class to header
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once at load

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Highlight active link on scroll
  const sections = document.querySelectorAll('section, .hero');
  const navScrollHighlight = () => {
    let scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      if (section.id && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${section.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', navScrollHighlight);

  // ==========================================================================
  // 2. Reveal Animations on Scroll
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // 3. Stats Counter Animation
  // ==========================================================================
  const statsSection = document.querySelector('.stats-section');
  const statNumbers = document.querySelectorAll('.stat-card-number');
  let countersAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const suffix = counter.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const increment = () => {
        current += Math.ceil(target / (duration / stepTime));
        if (current >= target) {
          counter.textContent = target + suffix;
        } else {
          counter.textContent = current + suffix;
          setTimeout(increment, stepTime);
        }
      };
      increment();
    });
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        animateCounters();
        countersAnimated = true;
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ==========================================================================
  // 4. Back to Top Button
  // ==========================================================================
  const backToTopBtn = document.querySelector('.float-back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('active');
    } else {
      backToTopBtn.classList.remove('active');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================================================
  // 5. Gallery Filter & Lightbox
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');
  
  let activeGalleryItems = Array.from(galleryItems);
  let currentImgIndex = 0;

  // Filter Items
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button style
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      // Filter gallery grid items
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });

      // Update list of visible items for lightbox navigation
      activeGalleryItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    });
  });

  // Open Lightbox
  galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      currentImgIndex = activeGalleryItems.indexOf(item);
      updateLightboxContent();
      
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop scrolling background
    });
  });

  const updateLightboxContent = () => {
    const activeItem = activeGalleryItems[currentImgIndex];
    const img = activeItem.querySelector('.gallery-img');
    const title = activeItem.querySelector('.gallery-overlay h4').textContent;
    const category = activeItem.querySelector('.gallery-overlay span').textContent;

    lightboxImg.src = img.src;
    lightboxCaption.innerHTML = `<strong>${title}</strong> - <span style="color:var(--accent-gold); text-transform: uppercase; font-size: 0.85em; font-weight: 600;">${category}</span>`;
  };

  // Close Lightbox
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Navigate Lightbox
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentImgIndex--;
    if (currentImgIndex < 0) {
      currentImgIndex = activeGalleryItems.length - 1;
    }
    updateLightboxContent();
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentImgIndex++;
    if (currentImgIndex >= activeGalleryItems.length) {
      currentImgIndex = 0;
    }
    updateLightboxContent();
  });

  // Keyboard navigation for Lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });

  // ==========================================================================
  // 6. Bilingual Form Validations & Modal Feedbacks
  // ==========================================================================
  const demoForm = document.getElementById('demo-form');
  const inquiryForm = document.getElementById('inquiry-form');
  const feedbackModal = document.getElementById('feedback-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Input elements
  const validateField = (input, rules) => {
    const value = input.value.trim();
    const group = input.closest('.form-group');
    
    // Reset status
    group.classList.remove('error', 'success');
    
    if (rules.required && !value) {
      setError(group, rules.reqMsg);
      return false;
    }
    
    if (rules.phone && !/^[6-9]\d{9}$/.test(value)) {
      setError(group, rules.phoneMsg);
      return false;
    }

    if (rules.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(group, rules.emailMsg);
      return false;
    }

    group.classList.add('success');
    return true;
  };

  const setError = (group, msg) => {
    group.classList.add('error');
    const errorDisplay = group.querySelector('.error-msg');
    errorDisplay.textContent = msg;
  };

  // Live validation on blur
  const setupLiveValidation = (form, config) => {
    Object.keys(config).forEach(fieldName => {
      const input = form.querySelector(`[name="${fieldName}"]`);
      if (input) {
        input.addEventListener('blur', () => validateField(input, config[fieldName]));
        input.addEventListener('input', () => {
          // Clear error during typing
          input.closest('.form-group').classList.remove('error');
        });
      }
    });
  };

  // Validation rules configuration
  const demoValidationRules = {
    student_name: {
      required: true,
      reqMsg: 'Student Name is required / विद्यार्थ्याचे नाव आवश्यक आहे'
    },
    parent_name: {
      required: true,
      reqMsg: 'Parent Name is required / पालकांचे नाव आवश्यक आहे'
    },
    mobile: {
      required: true,
      phone: true,
      reqMsg: 'Mobile number is required / मोबाईल नंबर आवश्यक आहे',
      phoneMsg: 'Enter a valid 10-digit mobile number / वैध १० अंकी मोबाईल नंबर प्रविष्ट करा'
    },
    class: {
      required: true,
      reqMsg: 'Please select a class / कृपया वर्ग निवडा'
    }
  };

  const inquiryValidationRules = {
    student_name: {
      required: true,
      reqMsg: 'Student Name is required / विद्यार्थ्याचे नाव आवश्यक आहे'
    },
    parent_name: {
      required: true,
      reqMsg: 'Parent Name is required / पालकांचे नाव आवश्यक आहे'
    },
    mobile: {
      required: true,
      phone: true,
      reqMsg: 'Mobile number is required / मोबाईल नंबर आवश्यक आहे',
      phoneMsg: 'Enter a valid 10-digit mobile number / वैध १० अंकी मोबाईल नंबर प्रविष्ट करा'
    },
    email: {
      email: true,
      emailMsg: 'Enter a valid email address / वैध ईमेल पत्ता प्रविष्ट करा'
    },
    class: {
      required: true,
      reqMsg: 'Please select a class / कृपया वर्ग निवडा'
    }
  };

  setupLiveValidation(demoForm, demoValidationRules);
  setupLiveValidation(inquiryForm, inquiryValidationRules);

  // Form submits
  const handleFormSubmit = (e, form, rules) => {
    e.preventDefault();
    let isFormValid = true;

    Object.keys(rules).forEach(fieldName => {
      const input = form.querySelector(`[name="${fieldName}"]`);
      if (input) {
        const isValid = validateField(input, rules[fieldName]);
        if (!isValid) isFormValid = false;
      }
    });

    if (isFormValid) {
      // Simulate API submit and show modal success
      feedbackModal.style.display = 'flex';
      
      // Clean inputs
      form.reset();
      
      // Remove success states
      form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('success', 'error');
      });
    }
  };

  demoForm.addEventListener('submit', (e) => handleFormSubmit(e, demoForm, demoValidationRules));
  inquiryForm.addEventListener('submit', (e) => handleFormSubmit(e, inquiryForm, inquiryValidationRules));

  // Close modal
  modalCloseBtn.addEventListener('click', () => {
    feedbackModal.style.display = 'none';
  });
  
  window.addEventListener('click', (e) => {
    if (e.target === feedbackModal) {
      feedbackModal.style.display = 'none';
    }
  });
});
