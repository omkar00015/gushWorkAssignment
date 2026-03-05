(function () {
  'use strict';
  const stickyHeader  = document.getElementById('stickyHeader');
  const inpageHeader  = document.getElementById('inpageHeader');
  let   lastScrollY   = 0;
  let   stickyVisible = false;

  function handleHeaderScroll() {
    const currentY = window.scrollY;
    const heroBottom = inpageHeader
      ? inpageHeader.getBoundingClientRect().bottom + currentY
      : window.innerHeight;

    if (currentY > heroBottom && !stickyVisible) {
      stickyHeader.classList.add('is-visible');
      stickyVisible = true;
    } else if (currentY <= heroBottom && stickyVisible) {
      stickyHeader.classList.remove('is-visible');
      stickyVisible = false;
    }

    lastScrollY = currentY;
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });


  const mobileMenuBtn  = document.getElementById('mobileMenuBtn');
  const mobileNav      = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  const galleryMain    = document.getElementById('galleryMain');
  const mainImg        = document.getElementById('mainGalleryImg');
  const thumbsWrapper  = document.getElementById('galleryThumbs');
  const galleryPrev    = document.getElementById('galleryPrev');
  const galleryNext    = document.getElementById('galleryNext');
  const zoomResult     = document.getElementById('zoomResult');

  let currentGalleryIndex = 0;

  if (mainImg && thumbsWrapper) {
    const thumbs = Array.from(thumbsWrapper.querySelectorAll('.thumb'));
    const imageSrcs = thumbs.map(t => t.querySelector('img').src);

    function setActiveThumb(index) {
      thumbs.forEach((t, i) => {
        t.classList.toggle('thumb--active', i === index);
        t.setAttribute('aria-selected', String(i === index));
      });
      mainImg.src = imageSrcs[index];
      currentGalleryIndex = index;
      if (zoomResult) zoomResult.style.backgroundImage = `url('${imageSrcs[index]}')`;
    }

    thumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', () => setActiveThumb(idx));
      thumb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') setActiveThumb(idx); });
    });

    if (galleryPrev) {
      galleryPrev.addEventListener('click', () => {
        const newIdx = (currentGalleryIndex - 1 + imageSrcs.length) % imageSrcs.length;
        setActiveThumb(newIdx);
      });
    }
    if (galleryNext) {
      galleryNext.addEventListener('click', () => {
        const newIdx = (currentGalleryIndex + 1) % imageSrcs.length;
        setActiveThumb(newIdx);
      });
    }
  }

  const processTabs  = document.getElementById('processTabs');
  const processPanes = document.querySelectorAll('.process-pane');

  if (processTabs) {
    const tabs = Array.from(processTabs.querySelectorAll('.process-tab'));

    tabs.forEach(tab => {
      tab.addEventListener('click', function () {
        const target = this.dataset.target;

        // Deactivate all tabs
        tabs.forEach(t => {
          t.classList.remove('process-tab--active');
          t.setAttribute('aria-selected', 'false');
        });

        // Hide all panes
        processPanes.forEach(pane => {
          pane.classList.remove('process-pane--active');
        });

        // Activate clicked tab
        this.classList.add('process-tab--active');
        this.setAttribute('aria-selected', 'true');

        // Show target pane
        const targetPane = document.getElementById(target);
        if (targetPane) {
          targetPane.classList.add('process-pane--active');
        }
      });
    });
  }

  const faqList = document.getElementById('faqList');

  if (faqList) {
    const faqItems = Array.from(faqList.querySelectorAll('.faq-item'));

    faqItems.forEach(item => {
      const btn    = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');

      if (!btn || !answer) return;

      btn.addEventListener('click', function () {
        const isOpen = item.classList.contains('faq-item--open');

        faqItems.forEach(fi => {
          fi.classList.remove('faq-item--open');
          const q = fi.querySelector('.faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('faq-item--open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = stickyVisible ? 72 : 0;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const reveals = document.querySelectorAll(
      '.feature-card, .portfolio-card, .testimonial-card, .resource-item, .faq-item'
    );

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity  = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach((el, i) => {
      el.style.opacity   = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.5s ease ${(i % 6) * 60}ms, transform 0.5s ease ${(i % 6) * 60}ms`;
      observer.observe(el);
    });
  }

})();
