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
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (hamburger) hamburger.addEventListener('click', toggleNav);
  navLinks.forEach(l => l.addEventListener('click', () => { if (nav.classList.contains('open')) toggleNav(); }));
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) toggleNav();
  });
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 40), { passive: true });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 100;
    sections.forEach(s => {
      const link = document.querySelector('.nav-link[href="#' + s.id + '"]');
      if (link && y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const t = document.querySelector(id);
      if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 75, behavior: 'smooth' }); }
    });
  });

  document.querySelectorAll('.img-placeholder[data-src]').forEach(el => {
    const src = el.getAttribute('data-src');
    if (!src) return;
    const img = new Image();
    img.onload = () => { el.classList.add('has-image'); el.style.backgroundImage = 'url(' + src + ')'; };
    img.onerror = () => {};
    img.src = src;
  });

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

  const today = new Date();
  dateInput.min = today.toISOString().slice(0, 10);

  function populateOptions(key) {
    optionSelect.innerHTML = '<option value="">Select option</option>';
    optionSelect.disabled = !key;
    if (!key || !SERVICES[key]) { priceDisplay.textContent = 'R0'; return; }
    SERVICES[key].options.forEach(o => {
      const opt = document.createElement('option');
      opt.value = o.label;
      opt.dataset.price = o.price;
      opt.textContent = o.label + ' – R' + o.price;
      optionSelect.appendChild(opt);
    });
  }
  function updatePrice() {
    const sel = optionSelect.options[optionSelect.selectedIndex];
    priceDisplay.textContent = 'R' + (sel && sel.dataset.price ? sel.dataset.price : '0');
    updateSummaryIfReady();
  }
  serviceSelect.addEventListener('change', () => { populateOptions(serviceSelect.value); updatePrice(); clearErr('service'); });
  optionSelect.addEventListener('change', () => { updatePrice(); clearErr('option'); });
  dateInput.addEventListener('change', () => { clearErr('date'); updateSummaryIfReady(); });
  timeInput.addEventListener('change', () => { clearErr('time'); updateSummaryIfReady(); });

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
    return new Date(iso + 'T00:00:00').toLocaleDateString('en-ZA', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  }

  function updateSummaryIfReady() {
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = serviceSelect.value;
    const option = optionSelect.value;
    const date = dateInput.value;
    const time = timeInput.value;
    if (service && option && date && time) {
      const sName = SERVICES[service] ? SERVICES[service].name : service;
      summaryList.innerHTML =
        (name ? '<li><span>Name</span><span>' + esc(name) + '</span></li>' : '') +
        (phone ? '<li><span>Phone</span><span>' + esc(phone) + '</span></li>' : '') +
        '<li><span>Service</span><span>' + esc(sName) + '</span></li>' +
        '<li><span>Option</span><span>' + esc(option) + '</span></li>' +
        '<li><span>Price</span><span>' + esc(priceDisplay.textContent) + '</span></li>' +
        '<li><span>Date</span><span>' + esc(formatDate(date)) + '</span></li>' +
        '<li><span>Time</span><span>' + esc(time) + '</span></li>';
      bookingSummary.hidden = false;
    }
  }

  function esc(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function validate() {
    let ok = true;
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    ['name','phone','service','option','date','time'].forEach(clearErr);
    if (!name) { showErr('name', 'Please enter your full name.'); ok = false; }
    if (!phone) { showErr('phone', 'Please enter your WhatsApp number.'); ok = false; }
    else if (phone.replace(/\D/g, '').length < 9) { showErr('phone', 'Enter a valid number.'); ok = false; }
    if (!serviceSelect.value) { showErr('service', 'Select a service.'); ok = false; }
    if (!optionSelect.value) { showErr('option', 'Select an option.'); ok = false; }
    if (!dateInput.value) { showErr('date', 'Choose a date.'); ok = false; }
    else {
      const d = new Date(dateInput.value + 'T00:00:00');
      const t = new Date(); t.setHours(0,0,0,0);
      if (d < t) { showErr('date', 'Choose today or a future date.'); ok = false; }
    }
    if (!timeInput.value) { showErr('time', 'Choose a time.'); ok = false; }
    return ok;
  }

  let submitting = false;
  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) { bookingSummary.hidden = true; return; }
    updateSummaryIfReady();
    bookingSummary.hidden = false;

    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const sKey = serviceSelect.value;
    const option = optionSelect.value;
    const price = priceDisplay.textContent;
    const date = dateInput.value;
    const time = timeInput.value;
    const notes = document.getElementById('notes').value.trim();
    const sName = SERVICES[sKey] ? SERVICES[sKey].name : sKey;

    let msg = 'Hello Nails by Shebang! I would like to request an appointment.\n\n';
    msg += '*Name:* ' + name + '\n*Phone:* ' + phone + '\n*Service:* ' + sName + '\n*Option:* ' + option + '\n*Price:* ' + price + '\n';
    msg += '*Preferred Date:* ' + formatDate(date) + '\n*Preferred Time:* ' + time + '\n';
    if (notes) msg += '*Notes:* ' + notes + '\n';
    msg += '\nPlease confirm availability. Thank you!';

    submitting = true;
    btnConfirm.disabled = true;
    btnConfirm.textContent = 'Opening WhatsApp...';
    bookingSuccess.hidden = false;

    const url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      submitting = false;
      btnConfirm.disabled = false;
      btnConfirm.textContent = 'Confirm Booking Request';
    }, 2500);
  });

  const modal = document.getElementById('service-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalOptions = document.getElementById('modal-options');
  const modalPrice = document.getElementById('modal-price');
  let curService = null, curOption = null;

  function openModal(key, preOpt) {
    const s = SERVICES[key];
    if (!s) return;
    curService = key; curOption = null;
    modalTitle.textContent = s.name;
    modalOptions.innerHTML = '';
    s.options.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'modal-option';
      b.innerHTML = '<span>' + o.label + '</span><span>R' + o.price + '</span>';
      if (preOpt && o.label === preOpt) {
        b.classList.add('selected');
        curOption = o;
        modalPrice.textContent = 'R' + o.price;
      }
      b.addEventListener('click', () => {
        modalOptions.querySelectorAll('.modal-option').forEach(x => x.classList.remove('selected'));
        b.classList.add('selected');
        curOption = o;
        modalPrice.textContent = 'R' + o.price;
      });
      modalOptions.appendChild(b);
    });
    if (!preOpt) modalPrice.textContent = 'R0';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.getElementById('modal-book-btn').addEventListener('click', () => {
    if (!curService || !curOption) { alert('Please select an option.'); return; }
    serviceSelect.value = curService;
    populateOptions(curService);
    optionSelect.value = curOption.label;
    updatePrice();
    closeModal();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('.service-prices li').forEach(li => {
    li.addEventListener('click', e => {
      e.stopPropagation();
      const card = li.closest('.service-card');
      openModal(card.dataset.service, li.dataset.option);
    });
  });
  document.querySelectorAll('.btn-book-service').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.service));
  });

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
  const lightboxBody = document.getElementById('lightbox-body');
  let lbIndex = 0;
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  function openLb(i) {
    lbIndex = i;
    const item = galleryItems[i];
    const ph = item.querySelector('.img-placeholder');
    lightboxBody.innerHTML = '';
    const clone = ph.cloneNode(true);
    lightboxBody.appendChild(clone);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLb() { lightbox.hidden = true; document.body.style.overflow = ''; }
  galleryItems.forEach((item, i) => item.addEventListener('click', () => openLb(i)));
  lightbox.querySelectorAll('[data-close-lightbox]').forEach(el => el.addEventListener('click', closeLb));
  document.getElementById('lightbox-prev').addEventListener('click', () => openLb((lbIndex - 1 + galleryItems.length) % galleryItems.length));
  document.getElementById('lightbox-next').addEventListener('click', () => openLb((lbIndex + 1) % galleryItems.length));
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lightbox-next').click();
  });

  const reviewForm = document.getElementById('review-form');
  const reviewsList = document.getElementById('reviews-list');
  const noReviews = document.getElementById('no-reviews');
  let rating = 0;

  document.querySelectorAll('#star-rating .star').forEach(star => {
    star.addEventListener('click', () => {
      rating = +star.dataset.value;
      document.getElementById('review-rating').value = rating;
      document.querySelectorAll('#star-rating .star').forEach(s => s.classList.toggle('active', +s.dataset.value <= rating));
    });
  });

  function loadReviews() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem('shebang_reviews') || '[]'); } catch (e) {}
    reviewsList.querySelectorAll('.review-card').forEach(c => c.remove());
    if (!list.length) { noReviews.hidden = false; return; }
    noReviews.hidden = true;
    list.slice().reverse().forEach(r => {
      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = '<div class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</div>' +
        '<p>' + esc(r.text) + '</p>' +
        '<p class="reviewer">' + esc(r.name) + '</p>' +
        '<p class="review-date">' + esc(r.date) + '</p>';
      reviewsList.appendChild(card);
    });
  }
  loadReviews();

  reviewForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('review-name').value.trim();
    const text = document.getElementById('review-text').value.trim();
    if (!name || !text || rating < 1) { alert('Please add name, rating and review.'); return; }
    let list = [];
    try { list = JSON.parse(localStorage.getItem('shebang_reviews') || '[]'); } catch (err) {}
    list.push({ name, text, rating, date: new Date().toLocaleDateString('en-ZA') });
    localStorage.setItem('shebang_reviews', JSON.stringify(list));
    reviewForm.reset();
    rating = 0;
    document.querySelectorAll('#star-rating .star').forEach(s => s.classList.remove('active'));
    loadReviews();
  });

  const asstToggle = document.getElementById('assistant-toggle');
  const asstPanel = document.getElementById('assistant-panel');
  const asstClose = document.getElementById('assistant-close');
  const asstMsgs = document.getElementById('assistant-messages');
  const asstForm = document.getElementById('assistant-form');
  const asstInput = document.getElementById('assistant-input');

  asstToggle.addEventListener('click', () => { asstPanel.hidden = !asstPanel.hidden; });
  asstClose.addEventListener('click', () => { asstPanel.hidden = true; });

  function addMsg(text, who) {
    const d = document.createElement('div');
    d.className = 'assistant-msg ' + who;
    d.textContent = text;
    asstMsgs.appendChild(d);
    asstMsgs.scrollTop = asstMsgs.scrollHeight;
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

  asstForm.addEventListener('submit', e => {
    e.preventDefault();
    const q = asstInput.value.trim();
    asstInput.value = '';
    handleQ(q);
  });
  document.querySelectorAll('.quick-q').forEach(b => b.addEventListener('click', () => handleQ(b.dataset.q)));

})();
