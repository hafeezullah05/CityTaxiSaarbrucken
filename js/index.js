
(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  // Saarbrücken coordinates
  const SB_LAT = 49.2354;
  const SB_LON = 6.9969;

  function getSunTimes(date, lat, lon) {
    const rad = Math.PI / 180;
    const J2000 = 2451545.0;
    const JD = date / 86400000 + 2440587.5;
    const n = Math.ceil(JD - J2000 - 0.0009 - lon / 360);
    const Jstar = n + 0.0009 + lon / 360;
    const M = (357.5291 + 0.98560028 * Jstar) % 360;
    const Mr = M * rad;
    const C = 1.9148 * Math.sin(Mr) + 0.0200 * Math.sin(2 * Mr) + 0.0003 * Math.sin(3 * Mr);
    const lambda = (M + C + 102.9372 + 180) % 360;
    const lr = lambda * rad;
    const Jtransit = J2000 + Jstar + 0.0053 * Math.sin(Mr) - 0.0069 * Math.sin(2 * lr);
    const sinD = Math.sin(lr) * Math.sin(23.4397 * rad);
    const cosD = Math.cos(Math.asin(sinD));
    const cosW = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * sinD) / (Math.cos(lat * rad) * cosD);
    if(Math.abs(cosW) > 1) return null;
    const W = Math.acos(cosW) / rad;
    const toDate = jd => new Date((jd - 2440587.5) * 86400000);
    return { sunrise: toDate(Jtransit - W / 360), sunset: toDate(Jtransit + W / 360) };
  }

  function applyHeroTime() {
    const hero = document.getElementById('home');
    const img = document.getElementById('heroBgImg');
    if(!hero || !img) return;
    const now = new Date();
    const times = getSunTimes(now, SB_LAT, SB_LON);
    const isDay = times ? (now >= times.sunrise && now <= times.sunset) : (now.getHours() >= 6 && now.getHours() < 20);
    const newSrc = isDay ? 'images/ludwig-morning.jpg' : 'images/ludwig-night.jpg';
    hero.setAttribute('data-time', isDay ? 'day' : 'night');
    if(img.src !== newSrc && !img.src.endsWith(newSrc)){
      img.style.opacity = '0';
      const tmp = new Image();
      tmp.onload = () => {
        img.src = newSrc;
        img.style.opacity = '1';
      };
      tmp.src = newSrc;
    }
  }

  const cookieRenderer = (el, dict) => {
    CTS.renderCookieNotice(el, dict);
  };

  const updateCopyright = (dict) => {
    CTS.applyCopyright('copyright_text', dict);
  };

  const autoresponseRenderer = (el, dict) => {
    if(!el || !dict) return;
    if(dict.autoresponse) el.value = dict.autoresponse;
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
    const promoStart = new Date(year, 8, 1, 0, 0, 0); // 1 Sep 00:00 local time (early preview)
    const promoEnd = new Date(year, 9, 5, 23, 59, 59, 999); // 5 Oct 23:59:59
    return now >= promoStart && now <= promoEnd;
  };

  const initUnityPromo = () => {
    const overlay = document.getElementById('unityPromo');
    const closeBtn = document.getElementById('unityPromoClose');
    if(!overlay || !closeBtn) return;
    if(!withinUnityPromoWindow()) return;

    const dialog = overlay.querySelector('.promo-card');
    let lastFocused = null;

    const hideOverlay = () => {
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.hidden = true;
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

    lastFocused = document.activeElement;
    overlay.hidden = false;
    overlay.style.opacity = '0';
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
      closeBtn.focus({ preventScroll: true });
    });

    document.addEventListener('keydown', handleKeydown);
    overlay.addEventListener('click', handleOverlayClick);

  };

  document.addEventListener('DOMContentLoaded', () => {
    applyHeroTime();
    CTS.initThemeToggle('theme-toggle-btn');
    CTS.initHamburger('hamburger', 'navMenu');
    CTS.initSmoothScroll({ linksSelector: '.nav-links a', headerSelector: 'header' });
    CTS.observeSections({ sectionIds: ['home','services','tariff','booking'], linksSelector: '.nav-links a', headerSelector: 'header' });
    CTS.initRevealObserver();
    CTS.initParallax();
    CTS.initCookieBanner({ bannerId: 'cookie', fabId: 'fab', raiseClass: 'fab-raised' });
    CTS.initFab();
    CTS.initScrollToTop('scroll-to-top');
    CTS.initLazyMaps();
    CTS.initSlideshow({ containerId: 'slideshow-container', interval: 2000 });

    testimonialQuoteEl = document.getElementById('testimonial_quote');
    testimonialAuthorEl = document.getElementById('testimonial_author');

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['tg1','tg2','tg3','lead','hero_bullets','h_services','services_intro','s_air_title','s_air_desc','s_corp_title','s_corp_desc','s_city_title','s_city_desc','s_krank_title','s_krank_desc','s_db_title','s_db_desc','s_payment_title','s_payment_desc','h_fleet','fleet_intro','fleet_spec1','fleet_spec2','h_tariff','tariff_intro','trust_item1','trust_item2','trust_item3','day_title','night_title','t_basic','t_u2','t_u10','t_f10','t_wait','t_basic2','t_u2b','t_o2','t_large','calc_title','lbl_tariff','lbl_distance','lbl_waiting','lbl_extras','calc_disclaimer','h_reviews','reviews_intro','reviews_fallback','btn_view_reviews','btn_leave_review','btn_book_now','testimonials_heading','h_booking','booking_intro','lbl_name','lbl_email','lbl_phone','lbl_message','booking_hint','booking_fast_title','booking_fast_desc','booking_fast_call','btn_send','h_find','business_title','business_bullets','privacy','gdpr1','gdpr2','lnk_imprint','lnk_privacy','lnk_jobs','job_ads_text','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking','footer_contact_title','footer_address_label','footer_phone_label','footer_email_label','footer_benefits','jobs','imprint_company','content_responsibility'],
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

    initUnityPromo();
  });
})();
