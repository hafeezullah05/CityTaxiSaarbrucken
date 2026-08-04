(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const UI_TEXT = {
    en: { title: 'Ask Nova', placeholder: 'Type your question…', send: 'Send', close: 'Close chat', open: 'Chat with Nova', you: 'You', nudge: 'New! Meet Nova, our AI assistant — ask anything, anytime.', nudgeClose: 'Dismiss', capReached: 'You\'ve reached today\'s question limit for Nova. For anything else, please call or WhatsApp us at +49 155 607 770 77 — we\'re available 24/7.', bookingSuccess: 'Your booking request has been sent! You\'ll receive a confirmation email shortly, and our team will contact you to confirm the details.', bookingError: 'I collected your details, but something went wrong sending the request. Please call or WhatsApp us directly at +49 155 607 770 77 so we don\'t miss your booking.' },
    de: { title: 'Nova fragen', placeholder: 'Ihre Frage…', send: 'Senden', close: 'Chat schließen', open: 'Chat mit Nova', you: 'Sie', nudge: 'Neu! Lernen Sie Nova kennen, unseren KI-Assistenten – jederzeit erreichbar.', nudgeClose: 'Schließen', capReached: 'Sie haben das heutige Frage-Limit für Nova erreicht. Für alles andere rufen Sie uns an oder schreiben Sie per WhatsApp: +49 155 607 770 77 — rund um die Uhr erreichbar.', bookingSuccess: 'Ihre Buchungsanfrage wurde gesendet! Sie erhalten in Kürze eine Bestätigungs-E-Mail, und unser Team meldet sich bei Ihnen, um die Details zu bestätigen.', bookingError: 'Ich habe Ihre Daten erfasst, aber beim Senden der Anfrage ist etwas schiefgelaufen. Bitte rufen Sie uns direkt an oder schreiben Sie per WhatsApp: +49 155 607 770 77, damit Ihre Buchung nicht verloren geht.' },
    fr: { title: 'Demander à Nova', placeholder: 'Votre question…', send: 'Envoyer', close: 'Fermer le chat', open: 'Discuter avec Nova', you: 'Vous', nudge: 'Nouveau ! Découvrez Nova, notre assistant IA — posez vos questions à tout moment.', nudgeClose: 'Fermer', capReached: 'Vous avez atteint la limite de questions du jour pour Nova. Pour toute autre demande, appelez-nous ou contactez-nous sur WhatsApp au +49 155 607 770 77 — disponibles 24h/24.', bookingSuccess: 'Votre demande de réservation a été envoyée ! Vous recevrez bientôt un e-mail de confirmation, et notre équipe vous contactera pour confirmer les détails.', bookingError: 'J\'ai bien noté vos informations, mais une erreur est survenue lors de l\'envoi de la demande. Merci de nous appeler ou de nous contacter sur WhatsApp au +49 155 607 770 77 pour ne pas perdre votre réservation.' }
  };

  const stripAccents = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const normalize = (str) => stripAccents(String(str || '').toLowerCase())
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Common words excluded from single-token matching so they can't rack up
  // score just by appearing in many keyword phrases (e.g. "you" in every
  // "are you a bot" / "are you human" / ... phrase of the identity topic).
  const STOPWORDS = new Set([
    'you','are','the','a','an','is','do','does','did','have','has','had','with','for','and','or','to','of',
    'in','on','at','my','me','i','we','us','can','could','will','would','your','it','this','that','how',
    'what','when','where','who','please','hi','hello','there','was',
    'sie','ich','du','wir','ist','sind','habe','haben','mit','fur','und','oder','zu','von','in','auf','bin',
    'mein','meine','kann','konnen','wird','werden','ihr','ihre','das','der','die','wie','was','wann','wo',
    'wer','bitte','euch','uns',
    'vous','je','tu','nous','est','sont','ai','avez','avons','avec','pour','et','ou','a','de','dans','sur',
    'suis','mon','ma','mes','peux','peut','pouvez','sera','seront','votre','vos','ce','cette','comment',
    'quoi','quand','ou','qui','merci'
  ]);

  const scoreEntry = (userNorm, userTokens, entry) => {
    let score = 0;
    const matchedTokens = new Set();
    entry.keywords.forEach(kw => {
      const kwNorm = normalize(kw);
      if(kwNorm.length > 3 && userNorm.includes(kwNorm)){
        score += kwNorm.split(' ').length * 3;
      }
    });
    entry.keywords.forEach(kw => {
      normalize(kw).split(' ').forEach(t => {
        if(t.length > 2 && !STOPWORDS.has(t) && userTokens.includes(t)) matchedTokens.add(t);
      });
    });
    return score + matchedTokens.size;
  };

  const findAnswer = (kb, query) => {
    const userNorm = normalize(query);
    if(!userNorm) return null;
    const userTokens = userNorm.split(' ');
    let best = null;
    let bestScore = 0;
    kb.entries.forEach(entry => {
      const score = scoreEntry(userNorm, userTokens, entry);
      if(score > bestScore){
        bestScore = score;
        best = entry;
      }
    });
    return bestScore > 0 ? best : null;
  };

  const CHAT_ENDPOINT = '/api/chat';
  const DAILY_LLM_CAP = 50;
  const REQUEST_TIMEOUT_MS = 15000;

  const todayKey = () => 'cts_chat_llm_' + new Date().toISOString().slice(0, 10);

  const getLlmUsageToday = () => {
    const raw = window.localStorage.getItem(todayKey());
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : 0;
  };

  const incrementLlmUsage = () => {
    window.localStorage.setItem(todayKey(), String(getLlmUsageToday() + 1));
  };

  const askLLM = async (message, lang, history) => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, lang, history }),
        signal: controller.signal
      });
      if(!res.ok) return null;
      const data = await res.json();
      if(data.booking && typeof data.booking === 'object') return { booking: data.booking };
      if(typeof data.reply === 'string' && data.reply.trim()) return { reply: data.reply.trim() };
      return null;
    } catch(err){
      return null;
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  // FormSubmit sits behind Cloudflare bot-detection that blocks server-to-server
  // requests, so a completed booking is submitted straight from the visitor's own
  // browser — the same endpoint and auto-response the site's manual form already uses.
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/citytaxisaarbruecken@gmail.com';

  const notifyOwnerWhatsApp = (summary) => {
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: summary })
    }).catch(() => {});
  };

  const submitBookingClientSide = async (booking) => {
    const messageBody = [
      'Booking request collected by Nova (AI chat assistant).',
      '',
      `Pickup: ${booking.pickup}`,
      `Drop-off: ${booking.dropoff}`,
      `Date & time: ${booking.datetime}`,
      `Passengers: ${booking.passengers}`,
      booking.vehicle ? `Vehicle: ${booking.vehicle}` : null,
      booking.notes ? `Notes: ${booking.notes}` : null
    ].filter(Boolean).join('\n');

    const payload = {
      Name: booking.name,
      Phone: booking.phone,
      Message: messageBody,
      _subject: 'New Booking Request via Nova (AI Chat)',
      _captcha: 'false',
      _autoresponse: 'Sehr geehrte Kundin, sehr geehrter Kunde,\n\nvielen Dank für Ihre Buchungsanfrage über unseren Chat-Assistenten. Wir haben Ihre Anfrage erhalten und melden uns in Kürze bei Ihnen, um die Buchung zu bestätigen. Vielen Dank, dass Sie unseren Service gewählt haben.\n\nMit freundlichen Grüßen,\nCity Taxi Saarbrücken Team'
    };

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      if(res.ok){
        notifyOwnerWhatsApp(
          `New booking request (via Nova chat)!\nName: ${booking.name}\nPhone: ${booking.phone}\n${booking.pickup} -> ${booking.dropoff}\n${booking.datetime}\nCheck your email for full details.`
        );
      }
      return res.ok;
    } catch(err){
      return false;
    }
  };

  CTS.initChatbot = function(){
    const toggle = document.createElement('button');
    toggle.className = 'chatbot-toggle';
    toggle.id = 'chatbotToggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = [
      '<svg class="chatbot-toggle-icon" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '  <rect x="4" y="8" width="16" height="12" rx="3"></rect>',
      '  <path d="M12 8V4"></path>',
      '  <circle cx="12" cy="3" r="1.4" fill="currentColor" stroke="none"></circle>',
      '  <circle cx="9" cy="14" r="1.4" fill="currentColor" stroke="none"></circle>',
      '  <circle cx="15" cy="14" r="1.4" fill="currentColor" stroke="none"></circle>',
      '  <path d="M9 17.5h6"></path>',
      '  <path d="M2 12h2"></path>',
      '  <path d="M20 12h2"></path>',
      '</svg>'
    ].join('');

    const panel = document.createElement('div');
    panel.className = 'chatbot-panel';
    panel.id = 'chatbotPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-label', 'City Taxi Saarbrücken chat assistant');
    panel.hidden = true;

    panel.innerHTML = [
      '<div class="chatbot-header">',
      '  <span class="chatbot-title" id="chatbotTitle">Ask City Taxi</span>',
      '  <button type="button" class="chatbot-close" id="chatbotClose" aria-label="Close chat">✕</button>',
      '</div>',
      '<div class="chatbot-messages" id="chatbotMessages" aria-live="polite"></div>',
      '<div class="chatbot-quick-replies" id="chatbotQuickReplies"></div>',
      '<form class="chatbot-input-row" id="chatbotForm">',
      '  <input type="text" id="chatbotInput" class="chatbot-input" autocomplete="off" />',
      '  <button type="submit" class="chatbot-send" id="chatbotSend">➤</button>',
      '</form>'
    ].join('');

    const nudge = document.createElement('div');
    nudge.className = 'chatbot-nudge';
    nudge.id = 'chatbotNudge';
    nudge.hidden = true;
    nudge.innerHTML = [
      '<button type="button" class="chatbot-nudge-close" id="chatbotNudgeClose" aria-label="Dismiss">✕</button>',
      '<p class="chatbot-nudge-text" id="chatbotNudgeText"></p>'
    ].join('');

    document.body.appendChild(toggle);
    document.body.appendChild(panel);
    document.body.appendChild(nudge);

    const nudgeTextEl = nudge.querySelector('#chatbotNudgeText');
    const nudgeCloseBtn = nudge.querySelector('#chatbotNudgeClose');
    const NUDGE_SEEN_KEY = 'cts_chat_nudge_seen';

    const dismissNudge = () => {
      nudge.classList.remove('chatbot-nudge-visible');
      window.setTimeout(() => { nudge.hidden = true; }, 250);
      window.localStorage.setItem(NUDGE_SEEN_KEY, '1');
    };

    const maybeShowNudge = () => {
      if(window.localStorage.getItem(NUDGE_SEEN_KEY)) return;
      if(!panel.hidden) return;
      nudge.hidden = false;
      window.setTimeout(() => nudge.classList.add('chatbot-nudge-visible'), 20);
    };

    nudgeCloseBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      dismissNudge();
    });
    nudge.addEventListener('click', () => {
      dismissNudge();
      openPanel();
    });

    const messagesEl = panel.querySelector('#chatbotMessages');
    const quickRepliesEl = panel.querySelector('#chatbotQuickReplies');
    const formEl = panel.querySelector('#chatbotForm');
    const inputEl = panel.querySelector('#chatbotInput');
    const closeBtn = panel.querySelector('#chatbotClose');
    const titleEl = panel.querySelector('#chatbotTitle');

    let currentKb = null;
    let currentUiText = UI_TEXT.en;
    let activeLang = 'en';
    let greeted = false;
    let conversationHistory = [];

    const addMessage = (text, who) => {
      const row = document.createElement('div');
      row.className = 'chatbot-msg ' + (who === 'user' ? 'chatbot-msg-user' : 'chatbot-msg-bot');
      text.split('\n').forEach(line => {
        const p = document.createElement('p');
        p.textContent = line;
        row.appendChild(p);
      });
      messagesEl.appendChild(row);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return row;
    };

    const showTyping = () => {
      const row = document.createElement('div');
      row.className = 'chatbot-msg chatbot-msg-bot chatbot-typing';
      row.innerHTML = '<span class="chatbot-typing-dot"></span><span class="chatbot-typing-dot"></span><span class="chatbot-typing-dot"></span>';
      messagesEl.appendChild(row);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return row;
    };

    const hideTyping = (el) => {
      if(el && el.parentNode) el.parentNode.removeChild(el);
    };

    const setComposerDisabled = (disabled) => {
      inputEl.disabled = disabled;
      formEl.querySelector('#chatbotSend').disabled = disabled;
    };

    const renderQuickReplies = () => {
      quickRepliesEl.innerHTML = '';
      if(!currentKb) return;
      currentKb.entries.filter(e => e.chip).forEach(entry => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chatbot-chip';
        chip.textContent = entry.chip;
        chip.addEventListener('click', () => handleUserQuery(entry.chip, entry));
        quickRepliesEl.appendChild(chip);
      });
    };

    const handleUserQuery = async (text, knownEntry) => {
      if(!text || !text.trim()) return;
      const trimmed = text.trim();
      addMessage(trimmed, 'user');
      inputEl.value = '';

      // Quick-reply chips answer instantly from the local knowledge base — no API call needed.
      if(knownEntry){
        window.setTimeout(() => addMessage(knownEntry.answer, 'bot'), 250);
        return;
      }

      setComposerDisabled(true);
      const typingEl = showTyping();

      const capReached = getLlmUsageToday() >= DAILY_LLM_CAP;
      let result = null;
      if(!capReached){
        result = await askLLM(trimmed, activeLang, conversationHistory);
      }

      if(result && result.booking){
        incrementLlmUsage();
        const submitted = await submitBookingClientSide(result.booking);
        hideTyping(typingEl);
        setComposerDisabled(false);
        inputEl.focus();
        const confirmText = submitted ? currentUiText.bookingSuccess : currentUiText.bookingError;
        conversationHistory.push({ role: 'user', content: trimmed });
        conversationHistory.push({ role: 'assistant', content: confirmText });
        if(conversationHistory.length > 8) conversationHistory = conversationHistory.slice(-8);
        addMessage(confirmText, 'bot');
        return;
      }

      hideTyping(typingEl);
      setComposerDisabled(false);
      inputEl.focus();

      if(result && result.reply){
        incrementLlmUsage();
        conversationHistory.push({ role: 'user', content: trimmed });
        conversationHistory.push({ role: 'assistant', content: result.reply });
        if(conversationHistory.length > 8) conversationHistory = conversationHistory.slice(-8);
        addMessage(result.reply, 'bot');
        return;
      }

      // The LLM call either failed or the daily cap was already hit — try the local
      // knowledge base before falling back, and be honest about *why* if it can't help.
      const entry = findAnswer(currentKb, trimmed);
      if(entry){
        addMessage(entry.answer, 'bot');
      } else if(capReached){
        addMessage(currentUiText.capReached, 'bot');
      } else {
        addMessage(currentKb.fallback, 'bot');
      }
    };

    const applyLang = (lang) => {
      const kbSet = window.CTS_CHATBOT_KB || {};
      activeLang = UI_TEXT[lang] ? lang : 'en';
      currentKb = kbSet[activeLang] || kbSet.en;
      currentUiText = UI_TEXT[activeLang];
      titleEl.textContent = currentUiText.title;
      inputEl.setAttribute('placeholder', currentUiText.placeholder);
      toggle.setAttribute('aria-label', currentUiText.open);
      closeBtn.setAttribute('aria-label', currentUiText.close);
      nudgeTextEl.textContent = currentUiText.nudge;
      nudgeCloseBtn.setAttribute('aria-label', currentUiText.nudgeClose);
      renderQuickReplies();
      conversationHistory = [];
      if(greeted){
        messagesEl.innerHTML = '';
        addMessage(currentKb.greeting, 'bot');
      }
    };

    const openPanel = () => {
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      if(!greeted){
        greeted = true;
        addMessage(currentKb.greeting, 'bot');
      }
      window.setTimeout(() => inputEl.focus(), 50);
    };

    const closePanel = () => {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      dismissNudge();
      if(panel.hidden) openPanel();
      else closePanel();
    });
    closeBtn.addEventListener('click', closePanel);

    formEl.addEventListener('submit', (event) => {
      event.preventDefault();
      handleUserQuery(inputEl.value);
    });

    document.addEventListener('keydown', (event) => {
      if(event.key === 'Escape' && !panel.hidden) closePanel();
    });

    if(CTS.onLangChange) CTS.onLangChange(applyLang);
    applyLang(CTS.getLang ? CTS.getLang('en') : 'en');

    window.setTimeout(maybeShowNudge, 2000);

    const cookieEl = document.getElementById('cookie');
    if(cookieEl && window.MutationObserver){
      const syncRaise = () => {
        const raised = cookieEl.classList.contains('is-visible');
        toggle.classList.toggle('chatbot-raised', raised);
        panel.classList.toggle('chatbot-raised', raised);
        nudge.classList.toggle('chatbot-raised', raised);
      };
      new MutationObserver(syncRaise).observe(cookieEl, { attributes: true, attributeFilter: ['class'] });
      syncRaise();
    }
  };
})();
