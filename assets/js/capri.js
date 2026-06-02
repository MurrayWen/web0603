document.addEventListener('DOMContentLoaded', () => {
  
  /* ==================================================
     1. HEADER SCROLL & MOBILE BURGER MENU
     ================================================== */
  const header = document.querySelector('.header');
  const burgerBtn = document.querySelector('.burger-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Add shadow and shrink header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });

  // Toggle mobile menu
  burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerBtn.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });


  /* ==================================================
     2. DYNAMIC STREETWEAR MOCKUP ROTATOR (HERO)
     ================================================== */
  const mockups = [
    'assets/images/hoodie_mockup.png',
    'assets/images/cargo_pants_mockup.png',
    'assets/images/jeans_mockup.png'
  ];
  const centralMockup = document.getElementById('hero-mockup-img');
  let currentMockupIdx = 0;

  if (centralMockup) {
    setInterval(() => {
      // Transition fade-out
      centralMockup.style.opacity = 0;
      centralMockup.style.transform = 'translateY(15px) scale(0.95)';
      
      setTimeout(() => {
        currentMockupIdx = (currentMockupIdx + 1) % mockups.length;
        centralMockup.src = mockups[currentMockupIdx];
        
        // Transition fade-in
        centralMockup.style.opacity = 1;
        centralMockup.style.transform = 'translateY(0) scale(1)';
      }, 500); // matches CSS animation duration transition
    }, 4000);
    
    // Add smooth transition css property inline
    centralMockup.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  }


  /* ==================================================
     3. COUNT-UP METRICS ANIMATION
     ================================================== */
  const countUpElements = document.querySelectorAll('.count-up');
  
  const animateCountUp = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0');
    let start = 0;
    const duration = 2000; // 2 seconds animation
    const startTime = performance.now();
    
    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const currentVal = start + easeProgress * (target - start);
      
      el.textContent = prefix + currentVal.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    
    requestAnimationFrame(updateCount);
  };

  // Intersection Observer for counting metrics
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCountUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  countUpElements.forEach(el => countObserver.observe(el));


  /* ==================================================
     4. SCROLL REVEAL ANIMATIONS
     ================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==================================================
     5. FAQ ACCORDION INTERACTIVITY
     ================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const headerBtn = item.querySelector('.faq-header-btn');
    const content = item.querySelector('.faq-content');

    headerBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all open FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-content').style.maxHeight = null;
      });

      // Toggle current FAQ
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });


  /* ==================================================
     6. SUCCESS STORIES CAROUSEL
     ================================================== */
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const nextBtn = document.querySelector('.carousel-btn-next');
  const prevBtn = document.querySelector('.carousel-btn-prev');
  const dotsContainer = document.querySelector('.carousel-dots');
  
  if (track && slides.length > 0) {
    let currentIndex = 0;
    
    // Create navigation dots dynamically
    const numDots = Math.ceil(slides.length / (window.innerWidth > 768 ? 2 : 1));
    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dotsContainer.appendChild(dot);
    }
    
    const dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));
    
    const updateCarousel = (index) => {
      const slideWidth = slides[0].getBoundingClientRect().width;
      const gap = 24; // 24px gap in css
      const slidesVisible = window.innerWidth > 768 ? 2 : 1;
      
      // Calculate offset
      let offset = index * (slideWidth + gap);
      
      // Boundaries check
      const maxIndex = slides.length - slidesVisible;
      if (index > maxIndex) {
        index = maxIndex;
        offset = index * (slideWidth + gap);
      }
      if (index < 0) {
        index = 0;
        offset = 0;
      }
      
      currentIndex = index;
      track.style.transform = `translateX(-${offset}px)`;
      
      // Update dots active state
      dots.forEach((dot, dotIdx) => {
        dot.classList.toggle('active', dotIdx === Math.floor(currentIndex / slidesVisible));
      });
      
      // Toggle button disabled style (optional)
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
      nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
      nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
    };
    
    // Add Click listeners
    nextBtn.addEventListener('click', () => {
      const slidesVisible = window.innerWidth > 768 ? 2 : 1;
      updateCarousel(currentIndex + slidesVisible);
    });
    
    prevBtn.addEventListener('click', () => {
      const slidesVisible = window.innerWidth > 768 ? 2 : 1;
      updateCarousel(currentIndex - slidesVisible);
    });
    
    dots.forEach((dot, dotIdx) => {
      dot.addEventListener('click', () => {
        const slidesVisible = window.innerWidth > 768 ? 2 : 1;
        updateCarousel(dotIdx * slidesVisible);
      });
    });
    
    // Initialize
    updateCarousel(0);
    
    // Re-align on window resize
    window.addEventListener('resize', () => {
      updateCarousel(currentIndex);
    });
  }


  /* ==================================================
     7. OFFER STACK BILLING TOGGLE
     ================================================== */
  const toggleContainer = document.getElementById('billing-toggle');
  const priceAmount = document.getElementById('price-amount');
  const pricePeriod = document.getElementById('price-period');
  const toggleLabels = document.querySelectorAll('.toggle-label');
  const pricingTag = document.getElementById('pricing-tag');
  
  if (toggleContainer) {
    toggleContainer.addEventListener('click', () => {
      toggleContainer.classList.toggle('active');
      const isAnnual = toggleContainer.classList.contains('active');
      
      // Highlight correct label
      toggleLabels.forEach(lbl => lbl.classList.toggle('active'));
      
      // Animate price update
      if (priceAmount) {
        priceAmount.style.transform = 'scale(0.85)';
        priceAmount.style.opacity = '0';
        
        setTimeout(() => {
          if (isAnnual) {
            priceAmount.textContent = '780';
            pricePeriod.textContent = '/ year';
            pricingTag.textContent = 'Save $384 / year';
          } else {
            priceAmount.textContent = '97';
            pricePeriod.textContent = '/ month';
            pricingTag.textContent = 'Popular Choice';
          }
          priceAmount.style.transform = 'scale(1)';
          priceAmount.style.opacity = '1';
        }, 200);
      }
    });
    
    // CSS Transition styling for price element
    priceAmount.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
  }
  
});
