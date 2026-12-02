/**
 * Nails by Shebang – Upgraded site script
 */
(function () {
  'use strict';

  const SERVICES = {
    'plain-set': { name: 'Plain Set', options: [
      { label: 'Short', price: 120 }, { label: 'Medium', price: 150 }, { label: 'Long', price: 180 }
    ]},
    'design-set': { name: 'Design Set', options: [
      { label: 'Short', price: 200 }, { label: 'Medium', price: 250 }, { label: 'Long', price: 300 }
    ]},
    'pedicure': { name: 'Pedicure', options: [
      { label: 'Plain', price: 120 }, { label: 'French', price: 150 }
    ]},
    'buff-shine': { name: 'Buff and Shine', options: [
      { label: 'Plain', price: 50 }, { label: 'Design', price: 100 }, { label: 'Soak Off', price: 80 }
    ]}
  };
  const WA = '27665278180';

  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleNav() {
    if (!nav || !hamburger) return;
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (hamburger) hamburger.addEventListener('click', toggleNav);
  navLinks.forEach(l => l.addEventListener('click', () => { if (nav && nav.classList.contains('open')) toggleNav(); }));
  document.addEventListener('click', e => {
    if (nav && hamburger && nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) toggleNav();
  });
  if (header) window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 40), { passive: true });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  // --- Booking form ---
  const serviceSelect = document.getElementById('service');
  const optionSelect = document.getElementById('option');
  const priceDisplay = document.getElementById('price-display');
  const dateInput = document.getElementById('date');
  const timeInput = document.getElementById('time');
  const bookingForm = document.getElementById('booking-form');
  const bookingSummary = document.getElementById('booking-summary');
  const summaryList = document.getElementById('summary-list');
  const btnConfirm = document.getElementById('btn-confirm-booking');
  const bookingSuccess = document.getElementById('booking-success');

  // Prevent past dates
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = yyyy + '-' + mm + '-' + dd;
  }

  function populateOptions(key) {
    if (!optionSelect || !priceDisplay) return;
    optionSelect.innerHTML = '<option value="">Select option</option>';
    optionSelect.disabled = !key;
    if (!key || !SERVICES[key]) { priceDisplay.textContent = 'R0'; return; }
    SERVICES[key].options.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.label;
      opt.dataset.price = o.price;
      opt.textContent = o.label + ' — R' + o.price;
      optionSelect.appendChild(opt);
    });
    optionSelect.disabled = false;
    priceDisplay.textContent = 'R0';
  }

  function updatePrice() {
    if (!optionSelect || !priceDisplay) return;
    const opt = optionSelect.options[optionSelect.selectedIndex];
    const p = opt && opt.dataset.price ? opt.dataset.price : '0';
    priceDisplay.textContent = 'R' + p;
    updateSummaryIfReady();
  }

  if (serviceSelect) serviceSelect.addEventListener('change', () => { populateOptions(serviceSelect.value); updatePrice(); clearErr('service'); });
  if (optionSelect) optionSelect.addEventListener('change', () => { updatePrice(); clearErr('option'); });
  if (dateInput) dateInput.addEventListener('change', () => { clearErr('date'); updateSummaryIfReady(); });
  if (timeInput) timeInput.addEventListener('change', () => { clearErr('time'); updateSummaryIfReady(); });

  function clearErr(f) {
    const e = document.getElementById('error-' + f);
    if (e) e.textContent = '';
    const el = document.getElementById(f === 'name' ? 'full-name' : f);
    if (el) el.classList.remove('error');
  }
  function showErr(f, msg) {
    const e = document.getElementById('error-' + f);
    if (e) e.textContent = msg;
    const el = document.getElementById(f === 'name' ? 'full-name' : f);
    if (el) el.classList.add('error');
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  }

  function updateSummaryIfReady() {
    if (!bookingSummary || !summaryList) return;
    const name = (document.getElementById('full-name') || {}).value || '';
    const phone = (document.getElementById('phone') || {}).value || '';
    const service = serviceSelect ? serviceSelect.value : '';
    const option = optionSelect ? optionSelect.value : '';
    const date = dateInput ? dateInput.value : '';
    const time = timeInput ? timeInput.value : '';
    if (name.trim() && phone.trim() && service && option && date && time) {
      const sName = SERVICES[service] ? SERVICES[service].name : service;
      const price = priceDisplay ? priceDisplay.textContent : 'R0';
      summaryList.innerHTML =
        '<li><span>Name</span><span>' + esc(name.trim()) + '</span></li>' +
        '<li><span>WhatsApp</span><span>' + esc(phone.trim()) + '</span></li>' +
        '<li><span>Service</span><span>' + esc(sName) + ' — ' + esc(option) + '</span></li>' +
        '<li><span>Price</span><span>' + esc(price) + '</span></li>' +
        '<li><span>Date</span><span>' + esc(formatDate(date)) + '</span></li>' +
        '<li><span>Time</span><span>' + esc(time) + '</span></li>';
      bookingSummary.hidden = false;
    }
  }

  function esc(s) {
    return String(s).replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>').replace(/"/g,'"');
  }

  function validate() {
    let ok = true;
    const name = (document.getElementById('full-name') || {}).value || '';
    const phone = (document.getElementById('phone') || {}).value || '';
    ['name','phone','service','option','date','time'].forEach(clearErr);
    if (!name.trim()) { showErr('name', 'Please enter your full name'); ok = false; }
    if (!phone.trim() || phone.replace(/\D/g,'').length < 9) { showErr('phone', 'Enter a valid WhatsApp number'); ok = false; }
    if (!serviceSelect || !serviceSelect.value) { showErr('service', 'Select a service'); ok = false; }
    if (!optionSelect || !optionSelect.value) { showErr('option', 'Select an option'); ok = false; }
    if (!dateInput || !dateInput.value) { showErr('date', 'Select a date'); ok = false; }
    else if (dateInput.value < dateInput.min) { showErr('date', 'Please choose a future date'); ok = false; }
    if (!timeInput || !timeInput.value) { showErr('time', 'Select a time'); ok = false; }
    return ok;
  }

  if (bookingForm) bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;
    updateSummaryIfReady();
    if (btnConfirm) {
      btnConfirm.disabled = true;
      btnConfirm.textContent = 'Opening WhatsApp…';
    }
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const sKey = serviceSelect.value;
    const option = optionSelect.value;
    const date = dateInput.value;
    const time = timeInput.value;
    const notes = (document.getElementById('notes') || {}).value || '';
    const sName = SERVICES[sKey] ? SERVICES[sKey].name : sKey;
    const price = priceDisplay ? priceDisplay.textContent : 'R0';
    let msg = 'Hello Nails by Shebang!%0A%0A*Booking Request*%0A' +
      'Name: ' + encodeURIComponent(name) + '%0A' +
      'WhatsApp: ' + encodeURIComponent(phone) + '%0A' +
      'Service: ' + encodeURIComponent(sName + ' — ' + option) + '%0A' +
      'Price: ' + encodeURIComponent(price) + '%0A' +
      'Preferred date: ' + encodeURIComponent(formatDate(date)) + '%0A' +
      'Preferred time: ' + encodeURIComponent(time);
    if (notes.trim()) msg += '%0ANotes: ' + encodeURIComponent(notes.trim());
    msg += '%0A%0APlease confirm if this time is available. Thank you!';
    const url = 'https://wa.me/' + WA + '?text=' + msg;
    window.open(url, '_blank');
    if (bookingSuccess) bookingSuccess.hidden = false;
    setTimeout(() => {
      if (btnConfirm) { btnConfirm.disabled = false; btnConfirm.textContent = 'Confirm Booking Request'; }
    }, 2500);
  });

  // --- Service modal ---
  const modal = document.getElementById('service-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalOptions = document.getElementById('modal-options');
  const modalPrice = document.getElementById('modal-price');
  const modalBookBtn = document.getElementById('modal-book-btn');
  let curService = null;
  let curOption = null;

  function openModal(key, preOpt) {
    const s = SERVICES[key];
    if (!s || !modal) return;
    curService = key; curOption = null;
    if (modalTitle) modalTitle.textContent = s.name;
    if (modalOptions) modalOptions.innerHTML = '';
    s.options.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'modal-option';
      b.innerHTML = '<span>' + o.label + '</span><span>R' + o.price + '</span>';
      if (preOpt && o.label === preOpt) {
        b.classList.add('selected');
        curOption = o;
        if (modalPrice) modalPrice.textContent = 'R' + o.price;
      }
      b.addEventListener('click', () => {
        modalOptions.querySelectorAll('.modal-option').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected');
        curOption = o;
        if (modalPrice) modalPrice.textContent = 'R' + o.price;
      });
      if (modalOptions) modalOptions.appendChild(b);
    });
    if (!preOpt && modalPrice) modalPrice.textContent = 'R0';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (modal) modal.hidden = true;
    document.body.style.overflow = '';
  }
  if (modal) modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  if (modalBookBtn) modalBookBtn.addEventListener('click', () => {
    if (!curService || !curOption) return;
    if (serviceSelect) {
      serviceSelect.value = curService;
      populateOptions(curService);
      if (optionSelect) optionSelect.value = curOption.label;
      updatePrice();
    }
    closeModal();
    const booking = document.getElementById('booking');
    if (booking) booking.scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.btn-book-service').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.service));
  });
  document.querySelectorAll('.service-prices li').forEach(li => {
    li.addEventListener('click', () => {
      const card = li.closest('.service-card');
      if (!card) return;
      openModal(card.dataset.service, li.dataset.option);
    });
  });

  // Gallery filter + lightbox (real images)
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        item.classList.toggle('hidden', f !== 'all' && item.dataset.category !== f);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  let lbIndex = 0;
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  function visibleGallery() {
    return galleryItems.filter(g => !g.classList.contains('hidden'));
  }

  function openLb(i) {
    const visible = visibleGallery();
    if (!visible.length || !lightbox) return;
    lbIndex = ((i % visible.length) + visible.length) % visible.length;
    const item = visible[lbIndex];
    const src = item.dataset.full || (item.querySelector('img') && item.querySelector('img').src);
    if (lightboxImage && src) {
      lightboxImage.src = src;
      lightboxImage.alt = (item.querySelector('img') && item.querySelector('img').alt) || 'Nail design';
    }
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    if (lightbox) lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const visible = visibleGallery();
      openLb(visible.indexOf(item));
    });
  });
  if (lightbox) {
    lightbox.querySelectorAll('[data-close-lightbox]').forEach(el => el.addEventListener('click', closeLb));
    const prev = document.getElementById('lightbox-prev');
    const next = document.getElementById('lightbox-next');
    if (prev) prev.addEventListener('click', () => openLb(lbIndex - 1));
    if (next) next.addEventListener('click', () => openLb(lbIndex + 1));
  }
  document.addEventListener('keydown', e => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
    if (e.key === 'ArrowRight') openLb(lbIndex + 1);
  });

  // --- Reviews (localStorage demo) ---
  const reviewForm = document.getElementById('review-form');
  const reviewsList = document.getElementById('reviews-list');
  const noReviews = document.getElementById('no-reviews');
  const starRating = document.getElementById('star-rating');
  const reviewRating = document.getElementById('review-rating');
  const STORAGE_KEY = 'shebang_reviews_v1';

  function loadReviews() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveReviews(arr) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  }
  function renderReviews() {
    if (!reviewsList) return;
    const arr = loadReviews();
    reviewsList.innerHTML = '';
    if (!arr.length) {
      reviewsList.innerHTML = '<p class="no-reviews" id="no-reviews">No reviews yet. Share your experience after your visit.</p>';
      return;
    }
    arr.slice().reverse().forEach(r => {
      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = '<div class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</div>' +
        '<p>' + esc(r.text) + '</p>' +
        '<p class="reviewer">' + esc(r.name) + '</p>' +
        '<p class="review-date">' + esc(r.date) + '</p>';
      reviewsList.appendChild(card);
    });
  }
  if (starRating) {
    starRating.querySelectorAll('.star').forEach(star => {
      star.addEventListener('click', () => {
        const v = parseInt(star.dataset.value, 10);
        if (reviewRating) reviewRating.value = v;
        starRating.querySelectorAll('.star').forEach(s => {
          s.classList.toggle('active', parseInt(s.dataset.value, 10) <= v);
        });
      });
    });
  }
  if (reviewForm) reviewForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = (document.getElementById('review-name') || {}).value || '';
    const text = (document.getElementById('review-text') || {}).value || '';
    const rating = parseInt((reviewRating || {}).value || '0', 10);
    if (!name.trim() || !text.trim() || rating < 1) {
      alert('Please enter your name, rating and review.');
      return;
    }
    const arr = loadReviews();
    arr.push({ name: name.trim(), text: text.trim(), rating: rating, date: new Date().toLocaleDateString('en-ZA') });
    saveReviews(arr);
    reviewForm.reset();
    if (reviewRating) reviewRating.value = '0';
    if (starRating) starRating.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
    renderReviews();
  });
  renderReviews();

  // --- Assistant ---
  const asstToggle = document.getElementById('assistant-toggle');
  const asstPanel = document.getElementById('assistant-panel');
  const asstClose = document.getElementById('assistant-close');
  const asstForm = document.getElementById('assistant-form');
  const asstInput = document.getElementById('assistant-input');
  const asstMessages = document.getElementById('assistant-messages');

  function toggleAsst(show) {
    if (!asstPanel) return;
    if (typeof show === 'boolean') asstPanel.hidden = !show;
    else asstPanel.hidden = !asstPanel.hidden;
  }
  if (asstToggle) asstToggle.addEventListener('click', () => toggleAsst());
  if (asstClose) asstClose.addEventListener('click', () => toggleAsst(false));

  function addMsg(text, who) {
    if (!asstMessages) return;
    const d = document.createElement('div');
    d.className = 'assistant-msg ' + who;
    d.textContent = text;
    asstMessages.appendChild(d);
    asstMessages.scrollTop = asstMessages.scrollHeight;
  }

  function answer(q) {
    const t = q.toLowerCase();
    if (/medium.*design|design.*medium/.test(t)) return 'A Medium Design Set is R250.';
    if (/short.*design|design.*short/.test(t)) return 'A Short Design Set is R200.';
    if (/long.*design|design.*long/.test(t)) return 'A Long Design Set is R300.';
    if (/medium.*plain|plain.*medium/.test(t)) return 'A Medium Plain Set is R150.';
    if (/short.*plain|plain.*short/.test(t)) return 'A Short Plain Set is R120.';
    if (/long.*plain|plain.*long/.test(t)) return 'A Long Plain Set is R180.';
    if (/design set|difference.*plain|plain.*design/.test(t)) return 'Plain Set is a solid colour (Short R120, Medium R150, Long R180). Design Set includes decorative designs (Short R200, Medium R250, Long R300).';
    if (/pedicure|french/.test(t)) return 'Pedicure: Plain R120, French R150.';
    if (/soak/.test(t)) return 'Soak Off is the removal of existing product from your nails. It is R80 under Buff and Shine.';
    if (/buff|shine/.test(t)) return 'Buff and Shine: Plain R50, Design R100, Soak Off R80.';
    if (/price|how much|cost/.test(t)) return 'Plain Set: Short R120, Medium R150, Long R180. Design Set: Short R200, Medium R250, Long R300. Pedicure: Plain R120, French R150. Buff & Shine: Plain R50, Design R100, Soak Off R80.';
    if (/book|appointment|how do i/.test(t)) return 'Go to the Book section, choose your service and option, enter your name, WhatsApp number, preferred date and time, then tap Confirm Booking Request. A WhatsApp message opens — send it. We reply to confirm availability.';
    if (/where|location|address/.test(t)) return 'We are in Tshehlwaneng, Mashengwaneng. WhatsApp: 066 527 8180.';
    if (/contact|whatsapp|phone|number/.test(t)) return 'WhatsApp us on 066 527 8180. You can use the Chat on WhatsApp buttons on this site.';
    if (/confirm|confirmed/.test(t)) return 'Submitting the form only sends a request. Your appointment is confirmed when we reply on WhatsApp.';
    if (/hello|hi|hey/.test(t)) return 'Hello! Ask me about services, prices, how to book, or our location.';
    return 'I can help with service prices, the difference between plain and design sets, how to book, location, and WhatsApp contact (066 527 8180). Try asking about a specific service or “How do I book?”';
  }

  function handleQ(q) {
    if (!q.trim()) return;
    addMsg(q, 'user');
    addMsg(answer(q), 'bot');
  }

  if (asstForm) asstForm.addEventListener('submit', e => {
    e.preventDefault();
    const q = (asstInput || {}).value || '';
    if (asstInput) asstInput.value = '';
    handleQ(q.trim());
  });
  document.querySelectorAll('.quick-q').forEach(b => b.addEventListener('click', () => handleQ(b.dataset.q || '')));

  // Fade-in on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.fade-in').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
  }

})();
