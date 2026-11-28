/**
 * Nails by Shebang – Main JavaScript
 * Static site with WhatsApp booking integration
 */

(function () {
  'use strict';

  const SERVICES = {
    'plain-set': {
      name: 'Plain Set',
      options: [
        { label: 'Short', price: 120 },
        { label: 'Medium', price: 150 },
        { label: 'Long', price: 180 }
      ]
    },
    'design-set': {
      name: 'Design Set',
      options: [
        { label: 'Short', price: 200 },
        { label: 'Medium', price: 250 },
        { label: 'Long', price: 300 }
      ]
    },
    'pedicure': {
      name: 'Pedicure',
      options: [
        { label: 'Plain', price: 120 },
        { label: 'French', price: 150 }
      ]
    },
    'buff-shine': {
      name: 'Buff and Shine',
      options: [
        { label: 'Plain', price: 50 },
        { label: 'Design', price: 100 },
        { label: 'Soak Off', price: 80 }
      ]
    }
  };

  const WHATSAPP_NUMBER = '27665278180';

  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const serviceSelect = document.getElementById('service');
  const optionSelect = document.getElementById('option');
  const priceDisplay = document.getElementById('price-display');
  const bookingForm = document.getElementById('booking-form');
  const bookingSummary = document.getElementById('booking-summary');
  const summaryList = document.getElementById('summary-list');
  const dateInput = document.getElementById('date');
  const modal = document.getElementById('service-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalOptions = document.getElementById('modal-options');
  const modalPrice = document.getElementById('modal-price');
  const modalBookBtn = document.getElementById('modal-book-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentModalService = null;
  let currentModalOption = null;
  let currentLightboxIndex = 0;
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryImages = Array.from(galleryItems).map(item => {
    const img = item.querySelector('img');
    return { src: img.src, alt: img.alt };
  });

  function toggleNav() {
    const isOpen = nav.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleNav);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) toggleNav();
    });
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
      toggleNav();
    }
  });

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const sections = document.querySelectorAll('section[id]');
  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  function setMinDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
  setMinDate();

  function populateOptions(serviceKey) {
    optionSelect.innerHTML = '<option value="">Select option</option>';
    optionSelect.disabled = !serviceKey;

    if (!serviceKey || !SERVICES[serviceKey]) {
      priceDisplay.textContent = 'R0';
      return;
    }

    SERVICES[serviceKey].options.forEach(opt => {
      const option = document.createElement('option');
      option.value = opt.label;
      option.dataset.price = opt.price;
      option.textContent = `${opt.label} – R${opt.price}`;
      optionSelect.appendChild(option);
    });
  }

  function updatePrice() {
    const selected = optionSelect.options[optionSelect.selectedIndex];
    const price = selected && selected.dataset.price ? selected.dataset.price : 0;
    priceDisplay.textContent = `R${price}`;
  }

  serviceSelect.addEventListener('change', () => {
    populateOptions(serviceSelect.value);
    updatePrice();
    clearError('service');
  });

  optionSelect.addEventListener('change', () => {
    updatePrice();
    clearError('option');
  });

  document.querySelectorAll('.service-prices li').forEach(li => {
    li.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = li.closest('.service-card');
      const serviceKey = card.dataset.service;
      const option = li.dataset.option;
      const price = li.dataset.price;
      openServiceModal(serviceKey, option, price);
    });
  });

  document.querySelectorAll('.btn-book-service').forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceKey = btn.dataset.service;
      openServiceModal(serviceKey);
    });
  });

  function openServiceModal(serviceKey, preselectOption = null, preselectPrice = null) {
    const service = SERVICES[serviceKey];
    if (!service) return;

    currentModalService = serviceKey;
    currentModalOption = null;
    modalTitle.textContent = service.name;
    modalOptions.innerHTML = '';

    service.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-option';
      btn.innerHTML = `<span>${opt.label}</span><span>R${opt.price}</span>`;
      btn.dataset.option = opt.label;
      btn.dataset.price = opt.price;

      if (preselectOption && opt.label === preselectOption) {
        btn.classList.add('selected');
        currentModalOption = { label: opt.label, price: opt.price };
        modalPrice.textContent = `R${opt.price}`;
      }

      btn.addEventListener('click', () => {
        modalOptions.querySelectorAll('.modal-option').forEach(o => o.classList.remove('selected'));
        btn.classList.add('selected');
        currentModalOption = { label: opt.label, price: opt.price };
        modalPrice.textContent = `R${opt.price}`;
      });

      modalOptions.appendChild(btn);
    });

    if (!preselectOption) {
      modalPrice.textContent = 'R0';
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    currentModalService = null;
    currentModalOption = null;
  }

  modal.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', closeModal);
  });

  modalBookBtn.addEventListener('click', () => {
    if (!currentModalService || !currentModalOption) {
      alert('Please select an option first.');
      return;
    }

    serviceSelect.value = currentModalService;
    populateOptions(currentModalService);
    optionSelect.value = currentModalOption.label;
    updatePrice();

    closeModal();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });

  function clearError(field) {
    const el = document.getElementById(`error-${field}`);
    if (el) el.textContent = '';
    const input = document.getElementById(field === 'name' ? 'full-name' : field);
    if (input) input.classList.remove('error');
  }

  function showError(field, message) {
    const el = document.getElementById(`error-${field}`);
    if (el) el.textContent = message;
    const input = document.getElementById(field === 'name' ? 'full-name' : field);
    if (input) input.classList.add('error');
  }

  function validateForm() {
    let valid = true;
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = serviceSelect.value;
    const option = optionSelect.value;
    const date = dateInput.value;
    const time = document.getElementById('time').value;

    ['name', 'phone', 'service', 'option', 'date', 'time'].forEach(clearError);

    if (!name) {
      showError('name', 'Please enter your full name.');
      valid = false;
    }

    if (!phone) {
      showError('phone', 'Please enter your WhatsApp or phone number.');
      valid = false;
    } else if (phone.replace(/\D/g, '').length < 9) {
      showError('phone', 'Please enter a valid phone number.');
      valid = false;
    }

    if (!service) {
      showError('service', 'Please select a service.');
      valid = false;
    }

    if (!option) {
      showError('option', 'Please select an option / length.');
      valid = false;
    }

    if (!date) {
      showError('date', 'Please choose a preferred date.');
      valid = false;
    } else {
      const selected = new Date(date + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        showError('date', 'Please select today or a future date.');
      valid = false;
      }
    }

    if (!time) {
      showError('time', 'Please choose a preferred time.');
      valid = false;
    }

    return valid;
  }

  function buildSummary() {
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const serviceKey = serviceSelect.value;
    const option = optionSelect.value;
    const price = priceDisplay.textContent;
    const date = dateInput.value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value.trim();
    const serviceName = SERVICES[serviceKey] ? SERVICES[serviceKey].name : serviceKey;

    summaryList.innerHTML = `
      <li><span>Name</span><span>${escapeHtml(name)}</span></li>
      <li><span>Phone</span><span>${escapeHtml(phone)}</span></li>
      <li><span>Service</span><span>${escapeHtml(serviceName)}</span></li>
      <li><span>Option</span><span>${escapeHtml(option)}</span></li>
      <li><span>Price</span><span>${escapeHtml(price)}</span></li>
      <li><span>Date</span><span>${escapeHtml(formatDate(date))}</span></li>
      <li><span>Time</span><span>${escapeHtml(time)}</span></li>
      ${notes ? `<li><span>Notes</span><span>${escapeHtml(notes)}</span></li>` : ''}
    `;
    bookingSummary.hidden = false;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  }

  function buildWhatsAppMessage() {
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const serviceKey = serviceSelect.value;
    const option = optionSelect.value;
    const price = priceDisplay.textContent;
    const date = dateInput.value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value.trim();
    const serviceName = SERVICES[serviceKey] ? SERVICES[serviceKey].name : serviceKey;

    let msg = `Hello Nails by Shebang! I would like to request an appointment.\n\n`;
    msg += `*Name:* ${name}\n`;
    msg += `*Phone:* ${phone}\n`;
    msg += `*Service:* ${serviceName}\n`;
    msg += `*Option:* ${option}\n`;
    msg += `*Price:* ${price}\n`;
    msg += `*Preferred Date:* ${formatDate(date)}\n`;
    msg += `*Preferred Time:* ${time}\n`;
    if (notes) msg += `*Notes:* ${notes}\n`;
    msg += `\nPlease confirm availability. Thank you!`;

    return msg;
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) {
      bookingSummary.hidden = true;
      return;
    }

    buildSummary();

    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  });

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxImage();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function updateLightboxImage() {
    const img = galleryImages[currentLightboxIndex];
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
  }

  function showPrev() {
    currentLightboxIndex = (currentLightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
  }

  function showNext() {
    currentLightboxIndex = (currentLightboxIndex + 1) % galleryImages.length;
    updateLightboxImage();
  }

  lightbox.querySelectorAll('[data-close-lightbox]').forEach(el => {
    el.addEventListener('click', closeLightbox);
  });

  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  const fadeEls = document.querySelectorAll('.service-card, .about-grid, .gallery-item, .booking-form-wrap, .whatsapp-card, .contact-info');
  fadeEls.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => observer.observe(el));

})();
