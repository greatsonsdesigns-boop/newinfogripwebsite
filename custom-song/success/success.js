(function () {
  'use strict';

  const CUSTOM_SONG_API_URL = 'https://script.google.com/macros/s/AKfycbziTp8sI0w9wcqO-ddMyGCDqSyuQHIFIpHcq3-6k2AMpDJCO45xVdKutlPZFSYeGA-D/exec';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     STATE SWITCH
     ------------------------------------------------------------ */
  function show(stateId) {
    ['suLoading', 'suSuccess', 'suSupport', 'suPending', 'suError'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.hidden = id !== stateId;
    });
  }

  /* ------------------------------------------------------------
     TRACKING
     ------------------------------------------------------------ */
  function track(eventName, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, Object.assign({}, params || {}));
      }
    } catch (_) {}
  }

  /* ------------------------------------------------------------
     LOADING TEXT ROTATION — staged status while verifying
     ------------------------------------------------------------ */
  const LOADING_STAGES = [
    'Order verify किया जा रहा है...',
    'Payment confirm हो रहा है...',
    'Invoice तैयार हो रहा है...'
  ];
  let loadingTimer = null;
  let loadingIndex = 0;

  function startLoadingStages() {
    stopLoadingStages();
    const el = document.getElementById('suLoadingText');
    if (!el) return;
    loadingIndex = 0;
    el.textContent = LOADING_STAGES[0];
    el.classList.remove('is-swap');
    loadingTimer = setInterval(() => {
      loadingIndex = (loadingIndex + 1) % LOADING_STAGES.length;
      el.classList.remove('is-swap');
      // force reflow so animation restarts
      void el.offsetWidth;
      el.textContent = LOADING_STAGES[loadingIndex];
      el.classList.add('is-swap');
    }, 1400);
  }

  function stopLoadingStages() {
    if (loadingTimer) {
      clearInterval(loadingTimer);
      loadingTimer = null;
    }
  }

  /* ------------------------------------------------------------
     CONFETTI — pure CSS particles, spawned once
     ------------------------------------------------------------ */
  function spawnConfetti() {
    if (reduceMotion) return;
    const container = document.getElementById('suConfetti');
    if (!container || container.dataset.spawned === '1') return;
    container.dataset.spawned = '1';

    const colors = ['#059669', '#10b981', '#0b1f44', '#1e40af', '#c81d25', '#f59e0b', '#34d399'];
    const count = 44;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'su-confetti__piece';

      const left = Math.random() * 100;
      const delay = Math.random() * 0.5;
      const duration = 1.8 + Math.random() * 1.2;
      const drift = (Math.random() - 0.5) * 200;      // px, horizontal drift
      const spin = 180 + Math.random() * 540;         // deg
      const size = 6 + Math.random() * 6;
      const height = 10 + Math.random() * 10;
      const color = colors[i % colors.length];
      const round = Math.random() > 0.5;

      piece.style.left = left + '%';
      piece.style.width = size + 'px';
      piece.style.height = height + 'px';
      piece.style.background = color;
      piece.style.borderRadius = round ? '50%' : '2px';
      piece.style.animationDelay = delay + 's';
      piece.style.animationDuration = duration + 's';
      piece.style.setProperty('--drift', drift + 'px');
      piece.style.setProperty('--spin', spin + 'deg');

      container.appendChild(piece);

      // Clean up after animation completes
      piece.addEventListener('animationend', () => {
        piece.remove();
      });
    }

    // Safety cleanup in case animationend doesn't fire
    setTimeout(() => {
      if (container) container.innerHTML = '';
    }, 4000);
  }

  /* ------------------------------------------------------------
     BACKEND FETCH
     ------------------------------------------------------------ */
  async function fetchOrderFromBackend(orderId) {
    if (!CUSTOM_SONG_API_URL || CUSTOM_SONG_API_URL.indexOf('PASTE_') === 0) return null;
    try {
      const res = await fetch(CUSTOM_SONG_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'getOrder', orderId: orderId })
      });
      if (!res.ok) return null;
      const json = await res.json();
      if (json.success && json.order) return json.order;
      return null;
    } catch (_) {
      return null;
    }
  }

  /* ------------------------------------------------------------
     FIRE PURCHASE ONCE — deduplicated per Order ID
     ------------------------------------------------------------ */
  function firePurchaseOnce(orderId) {
    try {
      var key = 'ig_purchase_fired_' + orderId;
      if (sessionStorage.getItem(key) === '1') return;
      sessionStorage.setItem(key, '1');

      // GA4 purchase
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'purchase', {
          transaction_id: orderId,
          value: 999,
          currency: 'INR',
          items: [{
            item_id: 'CUSTOM_SONG_999',
            item_name: 'Custom Professional Song',
            price: 999,
            quantity: 1
          }]
        });
      }

      // Meta Purchase
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Purchase', {
          value: 999,
          currency: 'INR',
          content_name: 'Custom Professional Song',
          content_ids: ['CUSTOM_SONG_999'],
          content_type: 'product'
        });
      }
    } catch (_) {}
  }

  /* ------------------------------------------------------------
     WHATSAPP LINK — pre-fill with Order ID
     ------------------------------------------------------------ */
  function updateWhatsAppMessage(orderId) {
    const msg = 'Hi, I just placed a Custom Song order. Order ID: ' + orderId;
    const url = 'https://wa.me/919928140288?text=' + encodeURIComponent(msg);
    const link = document.getElementById('suWhatsAppLink');
    const floatLink = document.getElementById('suFloatWa');
    if (link) link.href = url;
    if (floatLink) floatLink.href = url;
  }

  /* ------------------------------------------------------------
     INVOICE LINK — Drive URL → preview or direct download
     ------------------------------------------------------------ */
  function buildInvoiceUrl(link) {
    if (!link) return null;

    // Google Drive patterns:
    //   https://drive.google.com/file/d/FILE_ID/view?usp=sharing
    //   https://drive.google.com/open?id=FILE_ID
    if (link.indexOf('drive.google.com') !== -1) {
      const fileIdMatch = link.match(/\/d\/([^/]+)/) || link.match(/[?&]id=([^&]+)/);
      const fileId = fileIdMatch ? fileIdMatch[1] : null;

      // Prefer direct download for a real "Download" button
      if (fileId) {
        return 'https://drive.google.com/uc?export=download&id=' + fileId;
      }
      // Fallback to preview
      return link.replace('/view', '/preview');
    }

    return link;
  }

  /* ------------------------------------------------------------
     RENDER SUCCESS
     ------------------------------------------------------------ */
  function renderSuccess(orderId, order) {
    const oidSpan = document.querySelector('#suOrderId span');
    if (oidSpan) oidSpan.textContent = orderId;

    // Name (supports regional script)
    if (order.name) {
      const nameEl = document.getElementById('suName');
      const nameRow = document.getElementById('suNameRow');
      if (nameEl && nameRow) {
        nameEl.textContent = order.name;
        nameRow.hidden = false;
      }
    }

    // Invoice number
    if (order.invoiceNumber) {
      const invEl = document.getElementById('suInvoiceNum');
      const invRow = document.getElementById('suInvoiceRow');
      if (invEl && invRow) {
        invEl.textContent = order.invoiceNumber;
        invRow.hidden = false;
      }
    }

    // Invoice button
    if (order.invoiceLink) {
      const btn = document.getElementById('suInvoiceBtn');
      const btnLabel = document.getElementById('suInvoiceBtnLabel');
      if (btn) {
        const url = buildInvoiceUrl(order.invoiceLink);
        btn.href = url;
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener');
        btn.hidden = false;
        if (btnLabel) {
          btnLabel.textContent = (url && url.indexOf('export=download') !== -1)
            ? 'Download Invoice'
            : 'View Invoice';
        }
      }
    }

    updateWhatsAppMessage(orderId);
    show('suSuccess');
    const support = document.getElementById('suSupport');
    if (support) support.hidden = false;

    // Motion: confetti burst + scroll to top of card
    spawnConfetti();
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (_) {
      window.scrollTo(0, 0);
    }
  }

  /* ------------------------------------------------------------
     RENDER PENDING
     ------------------------------------------------------------ */
  function renderPending(orderId) {
    const retryBtn = document.getElementById('suRetryBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.reload();
      });
    }
    updateWhatsAppMessage(orderId);
    show('suPending');
    const support = document.getElementById('suSupport');
    if (support) support.hidden = false;
  }

  /* ------------------------------------------------------------
     INIT
     ------------------------------------------------------------ */
  async function init() {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('order');

    if (!orderId) {
      stopLoadingStages();
      show('suError');
      return;
    }

    // Begin staged loading text
    startLoadingStages();

    // Fetch from backend (with a small minimum visible delay so the
    // motion doesn't flash-and-disappear on fast connections)
    const minDelay = new Promise(resolve => setTimeout(resolve, 900));
    const fetchPromise = fetchOrderFromBackend(orderId);
    const [order] = await Promise.all([fetchPromise, minDelay]);

    stopLoadingStages();

    if (order) {
      if (order.paymentStatus === 'PAID') {
        renderSuccess(orderId, order);
        firePurchaseOnce(orderId);
        track('page_view_confirmation', { order_id: orderId });
      } else if (order.paymentStatus === 'PENDING') {
        renderPending(orderId);
      } else {
        show('suError');
      }
      return;
    }

    // SessionStorage fallback
    try {
      const stored = sessionStorage.getItem('infogrip_custom_song_order');
      if (stored) {
        const data = JSON.parse(stored);
        if (data.orderId === orderId && data.paymentStatus === 'PAID') {
          renderSuccess(orderId, data);
          firePurchaseOnce(orderId);
          return;
        }
      }
    } catch (_) {}

    show('suError');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
