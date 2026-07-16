(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const renderCookie = (el, dict) => {
    CTS.renderCookieNotice(el, dict);
  };

  document.addEventListener('DOMContentLoaded', () => {
    CTS.initThemeToggle('theme-toggle-btn');
    CTS.initHamburger('hamburger', 'navMenu');
    CTS.initCookieBanner({ bannerId: 'cookie', fabId: 'fab', raiseClass: 'fab-raised' });
    CTS.initFab();
    CTS.initChatbot();
    CTS.setYear('y');

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['imprint_title','imprint_owner_label','imprint_address_label','imprint_contact_label','imprint_tax_label','imprint_note','imprint_license','imprint_disclaimer','lnk_imprint','lnk_privacy','lnk_jobs','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking'],
      custom: {
        cookie_text: renderCookie,
        copyright_text: (el, dict) => CTS.applyCopyright('copyright_text', dict)
      },
      onApply: (lang, dict) => CTS.applyCopyright('copyright_text', dict)
    });
  });
})();
