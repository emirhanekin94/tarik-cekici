/* İstanbul Yol Yardım — Mobile-First Interactive Engine & iOS-Safe Conversion Tracking */
(function () {
  'use strict';

  var cfg = window.__SITE_ADS__ || {};
  var PHONE = cfg.whatsappNumber || '905466618242';
  var BRAND = cfg.brandName || 'İstanbul Yol Yardım';
  var lastCallConvTs = 0;

  // Deferred GA4 & Google Ads Loader (PageSpeed 100 safe — zero render blocking)
  var gtagLoaded = false;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
  }
  function loadGtagOnce() {
    if (gtagLoaded) return;
    var primaryId = cfg.ga4Id || cfg.adsId || '';
    if (!primaryId) return;
    gtagLoaded = true;
    window.gtag('js', new Date());
    if (cfg.ga4Id) window.gtag('config', cfg.ga4Id, { anonymize_ip: true });
    if (cfg.adsId) window.gtag('config', cfg.adsId);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(primaryId);
    document.head.appendChild(s);
  }
  ['pointerdown', 'click', 'touchstart', 'scroll', 'keydown'].forEach(function (evt) {
    window.addEventListener(evt, loadGtagOnce, { once: true, passive: true });
  });
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(loadGtagOnce, { timeout: 3500 });
  } else {
    setTimeout(loadGtagOnce, 3500);
  }

  window.gtag_report_conversion = function (sendTo, cb) {
    var target = sendTo || cfg.adsCallConversion || '';
    var now = Date.now();
    if (!target || now - lastCallConvTs < 1500) {
      if (typeof cb === 'function') cb();
      return true;
    }
    lastCallConvTs = now;
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          send_to: target,
          value: 1.0,
          currency: 'TRY',
          transport_type: 'beacon'
        });
      }
    } catch (e) {}
    if (typeof cb === 'function') setTimeout(cb, 120);
    return true;
  };

  function trackEvent(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, Object.assign({ transport_type: 'beacon' }, params || {}));
      }
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Mobile Menu Toggle
    var menuBtn = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var open = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
      });
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          drawer.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    // 2. Regions "Tüm Bölgeleri Göster" Toggle (6 -> 24 smooth reveal)
    var toggleBtn = document.getElementById('toggle-regions-btn');
    if (toggleBtn) {
      var expanded = false;
      var hiddenCards = document.querySelectorAll('.region-card.is-extra');
      var labelEl = toggleBtn.querySelector('span');
      toggleBtn.addEventListener('click', function () {
        expanded = !expanded;
        toggleBtn.classList.toggle('is-open', expanded);
        hiddenCards.forEach(function (c) {
          c.classList.toggle('is-hidden', !expanded);
        });
        var nextText = expanded
          ? 'Daha Az Bölge Göster'
          : 'Tüm İstanbul Bölgelerini Göster (' + (hiddenCards.length + 6) + ' Bölge)';
        if (labelEl) labelEl.textContent = nextText;
        else toggleBtn.textContent = nextText;
      });
    }

    // 3. FAQ Accordion
    document.querySelectorAll('.faq-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(function (i) {
          i.classList.remove('open');
          var b = i.querySelector('.faq-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // 4. Gallery Lightbox
    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightbox-img');
    var lbCap = document.getElementById('lightbox-caption');
    var lbClose = document.getElementById('lightbox-close');
    if (lb && lbImg) {
      document.querySelectorAll('.gallery-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
          lbImg.src = btn.getAttribute('data-full') || '';
          lbImg.alt = btn.getAttribute('data-cap') || '';
          if (lbCap) lbCap.textContent = btn.getAttribute('data-cap') || '';
          lb.classList.add('open');
        });
      });
      var closeLb = function () { lb.classList.remove('open'); };
      if (lbClose) lbClose.addEventListener('click', closeLb);
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
    }

    // 5. Desktop Smart Sticky Dock (Hides on Hero & Footer so zero overlap or CTA clutter)
    var sticky = document.getElementById('sticky-actions');
    var footer = document.getElementById('site-footer');
    if (sticky) {
      var footerVisible = false;
      function updateStickyDesktop() {
        var pastHero = window.scrollY > 420;
        sticky.classList.toggle('is-desktop-visible', pastHero && !footerVisible);
      }
      if (footer && 'IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
          footerVisible = entries.some(function (en) { return en.isIntersecting; });
          updateStickyDesktop();
        }, { rootMargin: '0px 0px 40px 0px', threshold: 0.02 });
        obs.observe(footer);
      }
      window.addEventListener('scroll', updateStickyDesktop, { passive: true });
      updateStickyDesktop();
    }

    // 6. Global Phone & WhatsApp Click Tracking (iOS-Safe)
    document.addEventListener('click', function (e) {
      var tel = e.target.closest('a[href^="tel:"]');
      if (tel) {
        trackEvent('click_call', { placement: tel.getAttribute('data-call-placement') || 'genel' });
        window.gtag_report_conversion(cfg.adsCallConversion);
        if (navigator.vibrate) navigator.vibrate(30);
      }

      var wp = e.target.closest('.btn-send-location');
      if (wp) {
        e.preventDefault();
        var region = wp.getAttribute('data-region') || 'İstanbul';
        var msg = 'Merhaba ' + BRAND + ', acil yol yardım / 7/24 servis desteğine ihtiyacım var. Bulunduğum Bölge: ' + region + ' (Konumumu hemen paylaşıyorum.)';
        var url = 'https://api.whatsapp.com/send?phone=' + PHONE + '&text=' + encodeURIComponent(msg);
        trackEvent('click_whatsapp', { region: region });
        if (cfg.adsWhatsappConversion) {
          window.gtag_report_conversion(cfg.adsWhatsappConversion, function () {
            window.location.href = url;
          });
        } else {
          setTimeout(function () { window.location.href = url; }, 90);
        }
      }
    });
  });
})();
