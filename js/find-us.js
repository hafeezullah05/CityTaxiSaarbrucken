
(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const hideFallbackOnLoad = () => {
    document.querySelectorAll('.map-container iframe').forEach(frame => {
      frame.addEventListener('load', () => {
        frame.closest('.map-container')?.classList.add('is-loaded');
      }, { once: true });
    });
  };

  const renderCookie = (el, dict) => {
    CTS.renderCookieNotice(el, dict);
  };

  document.addEventListener('DOMContentLoaded', () => {
    CTS.initThemeToggle('theme-toggle-btn');
    CTS.initHamburger('hamburger', 'navMenu');
    CTS.initCookieBanner({ bannerId: 'cookie', fabId: 'fab', raiseClass: 'fab-raised' });
    CTS.initFab();
    CTS.setYear('y');
    hideFallbackOnLoad();

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['h_find','business_title','imprint_owner_label','imprint_tax_label','footer_phone_label','footer_email_label','find_open','lnk_imprint','lnk_privacy','lnk_jobs','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking'],
      custom: {
        cookie_text: renderCookie,
        copyright_text: (el, dict) => CTS.applyCopyright('copyright_text', dict)
      },
      onApply: (lang, dict) => CTS.applyCopyright('copyright_text', dict)
    });
  });
})();
