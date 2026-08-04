
(function(){
  const CTS = window.CTS;
  if(!CTS) return;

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

  const initTariffTabs = () => {
    const dayTab = document.getElementById('dayTariffTab');
    const nightTab = document.getElementById('nightTariffTab');
    const dayTable = document.getElementById('dayTariffTable');
    const nightTable = document.getElementById('nightTariffTable');
    if(!dayTab || !nightTab || !dayTable || !nightTable) return;

    const show = (tab) => {
      const isDay = tab === 'day';
      dayTab.classList.toggle('active', isDay);
      nightTab.classList.toggle('active', !isDay);
      dayTab.setAttribute('aria-selected', String(isDay));
      nightTab.setAttribute('aria-selected', String(!isDay));
      dayTable.hidden = !isDay;
      nightTable.hidden = isDay;
    };

    dayTab.addEventListener('click', () => show('day'));
    nightTab.addEventListener('click', () => show('night'));
  };

  document.addEventListener('DOMContentLoaded', () => {
    CTS.initHamburger('hamburger', 'navMenu');
    CTS.initSmoothScroll({ linksSelector: '.nav-links a, .footer-col a[href^="#"]', headerSelector: 'header' });
    CTS.observeSections({ sectionIds: ['home','services','tariff','booking'], linksSelector: '.nav-links a', headerSelector: 'header' });
    CTS.initRevealObserver();
    CTS.initParallax();
    CTS.initCookieBanner({ bannerId: 'cookie', fabId: 'fab', raiseClass: 'fab-raised' });
    CTS.initFab();
    CTS.initScrollToTop('scroll-to-top');
    CTS.initChatbot();
    CTS.initLazyMaps();
    CTS.initSlideshow({ containerId: 'slideshow-container', interval: 2000 });
    initTariffTabs();

    testimonialQuoteEl = document.getElementById('testimonial_quote');
    testimonialAuthorEl = document.getElementById('testimonial_author');

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['hero_badge','tg1','tg2','tg3','lead','hero_bullets','h_services','services_intro','s_air_title','s_air_desc','s_corp_title','s_corp_desc','s_city_title','s_city_desc','s_krank_title','s_krank_desc','s_school_title','s_school_desc','s_db_title','s_db_desc','s_payment_title','s_payment_desc','pay_cash','pay_card','pay_contactless','pay_paypal','h_fleet','fleet_intro','fleet1_passengers','fleet1_feat1','fleet1_feat2','fleet1_feat3','fleet2_passengers','fleet2_feat1','fleet2_feat2','fleet2_feat3','h_tariff','tariff_intro','trust_item1','trust_item3','day_tab','night_tab','day_title','night_title','t_basic','t_u2','t_u10','t_f10','t_wait','t_basic2','t_u2b','t_o2','t_large','calc_title','lbl_tariff','calc_day_btn','calc_night_btn','lbl_distance','lbl_waiting','lbl_extras','calc_disclaimer','h_reviews','reviews_intro','gallery_caption','reviews_fallback','btn_view_reviews','btn_leave_review','btn_book_now','hero_call_btn','testimonials_heading','h_booking','booking_intro','lbl_name','lbl_email','lbl_phone','lbl_message','booking_hint','booking_fast_title','booking_fast_desc','booking_fast_call','btn_send','h_find','business_title','business_bullets','privacy','gdpr1','gdpr2','lnk_imprint','lnk_privacy','lnk_jobs','job_ads_text','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking','footer_tagline','footer_links_title','footer_nav_services','footer_nav_fleet','footer_nav_tariff','footer_nav_booking','footer_company_title','footer_nav_reviews','footer_address_text','footer_contact_title','footer_address_label','footer_phone_label','footer_email_label','footer_benefits','jobs','imprint_company','content_responsibility'],
      placeholderIds: { name: 'ph_name', email: 'ph_email', phone: 'ph_phone', message: 'ph_message' },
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
  });
})();
