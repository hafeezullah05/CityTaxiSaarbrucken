
(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const UNITY_PROMO_KEY = 'cts_unity_promo_2024';

  const cookieRenderer = (el, dict) => {
    el.innerHTML = `${dict.cookie_text} <a href="privacy.html">${dict.cookie_link1}</a>, <a href="imprint.html">${dict.cookie_link2}</a> ${dict.cookie_link3} <a href="privacy.html">${dict.cookie_link4}</a>.`;
  };

  const updateCopyright = (dict) => {
    CTS.applyCopyright('copyright_text', dict);
  };

  const autoresponseRenderer = (el, dict) => {
    if(!el || !dict) return;
    if(dict.autoresponse) el.value = dict.autoresponse;
  };

  const markLoadedMaps = () => {
    document.querySelectorAll('.map-container iframe').forEach(frame => {
      frame.addEventListener('load', () => {
        frame.closest('.map-container')?.classList.add('is-loaded');
      }, { once: true });
    });
  };

  let testimonialTimer = null;
  let testimonialIndex = 0;
  let testimonialItems = [];
  let testimonialQuoteEl = null;
  let testimonialAuthorEl = null;

  const renderTestimonial = () => {
    if(!testimonialQuoteEl || !testimonialAuthorEl || testimonialItems.length === 0) return;
    const current = testimonialItems[testimonialIndex];
    testimonialQuoteEl.textContent = `“${current.quote}”`;
    testimonialAuthorEl.textContent = current.author;
  };

  const startTestimonials = (dict) => {
    if(!testimonialQuoteEl || !testimonialAuthorEl) return;
    if(testimonialTimer) {
      clearInterval(testimonialTimer);
      testimonialTimer = null;
    }
    const list = Array.isArray(dict?.testimonials) ? dict.testimonials.filter(item => item && item.quote && item.author) : [];
    testimonialItems = list;
    testimonialIndex = 0;
    if(list.length === 0){
      testimonialQuoteEl.textContent = '';
      testimonialAuthorEl.textContent = '';
      return;
    }
    renderTestimonial();
    if(list.length > 1){
      testimonialTimer = setInterval(() => {
        testimonialIndex = (testimonialIndex + 1) % testimonialItems.length;
        renderTestimonial();
      }, 7000);
    }
  };

  const withinUnityPromoWindow = () => {
    const now = new Date();
    const year = now.getFullYear();
    const promoStart = new Date(year, 9, 1, 0, 0, 0); // 1 Oct local time
    const promoEnd = new Date(year, 9, 5, 23, 59, 59, 999); // 5 Oct 23:59:59
    return now >= promoStart && now <= promoEnd;
  };

  const initUnityPromo = () => {
    const overlay = document.getElementById('unityPromo');
    const closeBtn = document.getElementById('unityPromoClose');
    if(!overlay || !closeBtn) return;
    if(!withinUnityPromoWindow()) return;
    if(sessionStorage.getItem(UNITY_PROMO_KEY) === 'dismissed') return;

    const dialog = overlay.querySelector('.promo-card');
    let lastFocused = null;

    const hideOverlay = () => {
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.hidden = true;
        sessionStorage.setItem(UNITY_PROMO_KEY, 'dismissed');
        if(lastFocused && typeof lastFocused.focus === 'function'){
          lastFocused.focus({ preventScroll: true });
        }
      }, 260);
      document.removeEventListener('keydown', handleKeydown);
      overlay.removeEventListener('click', handleOverlayClick);
      closeBtn.removeEventListener('click', hideOverlay);
    };

    const handleKeydown = (event) => {
      if(event.key === 'Escape'){
        event.preventDefault();
        hideOverlay();
      }
      if(event.key === 'Tab' && dialog){
        const focusable = dialog.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])');
        if(focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if(event.shiftKey && document.activeElement === first){
          event.preventDefault();
          last.focus();
        } else if(!event.shiftKey && document.activeElement === last){
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleOverlayClick = (event) => {
      if(event.target === overlay) hideOverlay();
    };

    closeBtn.addEventListener('click', hideOverlay);

    overlay.hidden = false;
    overlay.style.opacity = '0';
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      closeBtn.focus({ preventScroll: true });
    });

    document.addEventListener('keydown', handleKeydown);
    overlay.addEventListener('click', handleOverlayClick);

    lastFocused = document.activeElement;
  };

  document.addEventListener('DOMContentLoaded', () => {
    CTS.initThemeToggle('theme-toggle-btn');
    CTS.initHamburger('hamburger', 'navMenu');
    CTS.initSmoothScroll({ linksSelector: '.nav-links a', headerSelector: 'header' });
    CTS.observeSections({ sectionIds: ['home','services','tariff','booking'], linksSelector: '.nav-links a', headerSelector: 'header' });
    CTS.initRevealObserver();
    CTS.initParallax();
    CTS.initCookieBanner({ bannerId: 'cookie', fabId: 'fab', raiseClass: 'fab-raised' });
    CTS.initFab();
    CTS.initScrollToTop('scroll-to-top');
    markLoadedMaps();
    CTS.lazyLoad('iframe[data-src]');
    CTS.initSlideshow({ containerId: 'slideshow-container', interval: 2000 });

    testimonialQuoteEl = document.getElementById('testimonial_quote');
    testimonialAuthorEl = document.getElementById('testimonial_author');

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['tg1','tg2','tg3','lead','hero_bullets','h_services','services_intro','s_air_title','s_air_desc','s_corp_title','s_corp_desc','s_city_title','s_city_desc','s_krank_title','s_krank_desc','s_db_title','s_db_desc','s_payment_title','s_payment_desc','h_fleet','fleet_intro','fleet_spec1','fleet_spec2','h_tariff','tariff_intro','trust_item1','trust_item2','trust_item3','day_title','night_title','t_basic','t_u2','t_u10','t_f10','t_wait','t_basic2','t_u2b','t_o2','calc_title','lbl_tariff','lbl_distance','lbl_waiting','lbl_extras','lbl_passengers','calc_disclaimer','h_reviews','reviews_intro','reviews_fallback','btn_view_reviews','btn_leave_review','btn_book_now','testimonials_heading','h_booking','booking_intro','lbl_name','lbl_email','lbl_phone','lbl_message','booking_hint','booking_fast_title','booking_fast_desc','booking_fast_call','btn_send','h_find','business_title','business_bullets','privacy','gdpr1','gdpr2','lnk_imprint','lnk_privacy','lnk_jobs','job_ads_text','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking','footer_contact_title','footer_address_label','footer_phone_label','footer_email_label','footer_benefits','jobs','imprint_company','content_responsibility'],
      placeholderIds: { name: 'ph_name', email: 'ph_email', phone: 'ph_phone', message: 'ph_message' },
      selectId: 'timeType',
      custom: {
        cookie_text: cookieRenderer,
        copyright_text: (el, dict) => updateCopyright(dict),
        autoresponse: autoresponseRenderer
      },
      onApply: (lang, dict) => {
        CTS.setYear('y');
        updateCopyright(dict);
        startTestimonials(dict);
      }
    });

    CTS.onLangChange((lang, dict) => {
      const phoneBtn = document.getElementById('booking_fast_call');
      if(phoneBtn) phoneBtn.textContent = dict.booking_fast_call;
      const autoresponseField = document.getElementById('autoresponse');
      if(autoresponseField && dict.autoresponse) autoresponseField.value = dict.autoresponse;
      startTestimonials(dict);
    });

    initUnityPromo();
  });
})();
