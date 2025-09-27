
(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const cookieRenderer = (el, dict) => {
    el.innerHTML = `${dict.cookie_text} <a href="privacy.html">${dict.cookie_link1}</a>, <a href="imprint.html">${dict.cookie_link2}</a> ${dict.cookie_link3} <a href="privacy.html">${dict.cookie_link4}</a>.`;
  };

  const updateCopyright = (dict) => {
    CTS.applyCopyright('copyright_text', dict);
  };

  const markLoadedMaps = () => {
    document.querySelectorAll('.map-container iframe').forEach(frame => {
      frame.addEventListener('load', () => {
        frame.closest('.map-container')?.classList.add('is-loaded');
      }, { once: true });
    });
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

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['tg1','tg2','tg3','lead','hero_bullets','h_services','services_intro','s_air_title','s_air_desc','s_corp_title','s_corp_desc','s_city_title','s_city_desc','s_krank_title','s_krank_desc','s_db_title','s_db_desc','s_payment_title','s_payment_desc','h_fleet','fleet_intro','fleet_spec1','fleet_spec2','h_tariff','tariff_intro','day_title','night_title','t_basic','t_u2','t_u10','t_f10','t_wait','t_basic2','t_u2b','t_o2','calc_title','lbl_tariff','lbl_distance','lbl_waiting','lbl_extras','lbl_passengers','calc_disclaimer','h_reviews','reviews_intro','reviews_fallback','btn_view_reviews','btn_leave_review','h_booking','booking_intro','lbl_name','lbl_email','lbl_phone','lbl_message','booking_hint','booking_fast_title','booking_fast_desc','booking_fast_call','btn_send','h_find','business_title','business_bullets','privacy','gdpr1','gdpr2','lnk_imprint','lnk_privacy','lnk_jobs','job_ads_text','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking','footer_contact_title','footer_address_label','footer_phone_label','footer_email_label','footer_benefits','jobs','imprint_company','content_responsibility'],
      placeholderIds: { name: 'ph_name', email: 'ph_email', phone: 'ph_phone', message: 'ph_message' },
      selectId: 'timeType',
      custom: {
        cookie_text: cookieRenderer,
        copyright_text: (el, dict) => updateCopyright(dict)
      },
      onApply: (lang, dict) => {
        CTS.setYear('y');
        updateCopyright(dict);
      }
    });

    CTS.onLangChange((lang, dict) => {
      const phoneBtn = document.getElementById('booking_fast_call');
      if(phoneBtn) phoneBtn.textContent = dict.booking_fast_call;
    });
  });
})();
