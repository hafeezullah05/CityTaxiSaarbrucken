
(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const cookieRenderer = (el, dict) => {
    CTS.renderCookieNotice(el, dict);
  };

  const updateCopyright = (dict) => {
    CTS.applyCopyright('copyright_text', dict);
  };

  const renderReviewGrid = (dict) => {
    const grid = document.getElementById('reviewGrid');
    if(!grid) return;
    const list = Array.isArray(dict?.testimonials) ? dict.testimonials.filter(item => item && item.quote && item.author) : [];
    grid.innerHTML = '';
    list.slice(0, 4).forEach(item => {
      const authorName = item.author.replace(/^—\s*/, '');
      const initial = authorName.trim().charAt(0).toUpperCase() || '?';

      const card = document.createElement('div');
      card.className = 'review-card';

      const stars = document.createElement('div');
      stars.className = 'review-stars';
      stars.setAttribute('aria-hidden', 'true');
      stars.textContent = '★★★★★';
      card.appendChild(stars);

      const quote = document.createElement('p');
      quote.className = 'review-quote';
      quote.textContent = `"${item.quote}"`;
      card.appendChild(quote);

      const footer = document.createElement('div');
      footer.className = 'review-footer';

      const avatar = document.createElement('span');
      avatar.className = 'review-avatar';
      avatar.textContent = initial;
      avatar.setAttribute('aria-hidden', 'true');
      footer.appendChild(avatar);

      const name = document.createElement('span');
      name.className = 'review-author';
      name.textContent = authorName;
      footer.appendChild(name);

      card.appendChild(footer);
      grid.appendChild(card);
    });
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

  // FormSubmit sits behind Cloudflare bot-detection that blocks server-to-server
  // requests (see netlify/functions/chat.js), so the booking is submitted straight
  // from the visitor's own browser — same endpoint the chatbot's booking flow uses.
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/citytaxisaarbruecken@gmail.com';

  const notifyOwnerWhatsApp = (summary) => {
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: summary })
    }).catch(() => {});
  };

  const initBookingForm = () => {
    const form = document.getElementById('bookingForm');
    const statusEl = document.getElementById('bookingStatus');
    const sendBtn = document.getElementById('btn_send');
    if(!form || !statusEl) return;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const lang = CTS.getLang ? CTS.getLang('de') : 'de';
      const dict = CTS.getDict(lang);
      const booking = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        pickup: document.getElementById('pickup').value.trim(),
        dropoff: document.getElementById('dropoff').value.trim(),
        datetime: document.getElementById('datetime').value,
        passengers: document.getElementById('passengers').value,
        vehicle: document.getElementById('vehicle').value,
        notes: document.getElementById('notes').value.trim()
      };

      const messageBody = [
        `Pickup: ${booking.pickup}`,
        `Drop-off: ${booking.dropoff}`,
        `Date & time: ${booking.datetime}`,
        `Passengers: ${booking.passengers}`,
        `Vehicle: ${booking.vehicle}`,
        booking.notes ? `Notes: ${booking.notes}` : null
      ].filter(Boolean).join('\n');

      const payload = {
        Name: booking.name,
        Phone: booking.phone,
        Message: messageBody,
        _subject: 'New Booking Request',
        _captcha: 'false',
        _autoresponse: 'Sehr geehrte Kundin, sehr geehrter Kunde,\n\nvielen Dank für Ihre Buchungsanfrage über unsere Website. Wir haben Ihre Anfrage erhalten und melden uns in Kürze bei Ihnen, um die Buchung zu bestätigen. Vielen Dank, dass Sie unseren Service gewählt haben.\n\nMit freundlichen Grüßen,\nCity Taxi Saarbrücken Team'
      };

      if(sendBtn) sendBtn.disabled = true;
      statusEl.textContent = dict.booking_sending || 'Sending…';

      try {
        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        if(res.ok){
          statusEl.textContent = dict.booking_success || 'Thanks! Your booking request has been sent — we\'ll confirm shortly.';
          form.reset();
          notifyOwnerWhatsApp(
            `New booking request!\nName: ${booking.name}\nPhone: ${booking.phone}\n${booking.pickup} -> ${booking.dropoff}\n${booking.datetime}\nCheck your email for full details.`
          );
        } else {
          statusEl.textContent = dict.booking_error || 'Something went wrong sending your request. Please call or WhatsApp us instead.';
        }
      } catch(err){
        statusEl.textContent = dict.booking_error || 'Something went wrong sending your request. Please call or WhatsApp us instead.';
      } finally {
        if(sendBtn) sendBtn.disabled = false;
      }
    });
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
    initTariffTabs();
    initBookingForm();

    CTS.initLanguage({
      defaultLang: 'de',
      textIds: ['hero_badge','tg1','tg2','tg3','lead','hero_bullets','h_services','services_intro','s_air_title','s_air_desc','s_corp_title','s_corp_desc','s_city_title','s_city_desc','s_krank_title','s_krank_desc','s_school_title','s_school_desc','s_db_title','s_db_desc','s_payment_title','s_payment_desc','pay_cash','pay_card','pay_contactless','pay_paypal','h_fleet','fleet_intro','fleet1_passengers','fleet1_feat1','fleet1_feat2','fleet1_feat3','fleet2_passengers','fleet2_feat1','fleet2_feat2','fleet2_feat3','h_tariff','tariff_intro','trust_item1','trust_item3','day_tab','night_tab','day_title','night_title','t_basic','t_u2','t_u10','t_f10','t_wait','t_basic2','t_u2b','t_o2','t_large','calc_title','lbl_tariff','calc_day_btn','calc_night_btn','lbl_distance','lbl_waiting','lbl_extras','calc_disclaimer','h_reviews','reviews_intro','btn_view_reviews','btn_leave_review','btn_book_now','hero_call_btn','h_booking','booking_intro','lbl_name','lbl_phone','lbl_pickup','lbl_dropoff','lbl_datetime','lbl_passengers','lbl_vehicle','lbl_notes','booking_hint','booking_fast_title','booking_fast_desc','booking_fast_call','btn_send','h_find','business_title','business_bullets','privacy','gdpr1','gdpr2','lnk_imprint','lnk_privacy','lnk_jobs','job_ads_text','cookie_title','essentialsCookies','declineCookies','acceptCookies','nav_home','nav_services','nav_tariff','nav_booking','footer_tagline','footer_links_title','footer_nav_services','footer_nav_fleet','footer_nav_tariff','footer_nav_booking','footer_company_title','footer_nav_reviews','footer_address_text','footer_contact_title','footer_address_label','footer_phone_label','footer_email_label','footer_benefits','jobs','imprint_company','content_responsibility'],
      placeholderIds: { name: 'ph_name', phone: 'ph_phone', pickup: 'ph_pickup', dropoff: 'ph_dropoff', notes: 'ph_notes' },
      custom: {
        cookie_text: cookieRenderer,
        copyright_text: (el, dict) => updateCopyright(dict)
      },
      onApply: (lang, dict) => {
        CTS.setYear('y');
        updateCopyright(dict);
        renderReviewGrid(dict);
      }
    });
  });
})();
