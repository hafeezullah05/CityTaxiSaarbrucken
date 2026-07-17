(function(){
  const CTS = window.CTS;
  if(!CTS) return;

  const UI_TEXT = {
    en: { title: 'Ask City Taxi', placeholder: 'Type your question…', send: 'Send', close: 'Close chat', open: 'Chat with us', you: 'You', nudge: 'New! Ask our AI assistant anything, anytime.', nudgeClose: 'Dismiss', capReached: 'You\'ve reached today\'s question limit for our AI assistant. For anything else, please call or WhatsApp us at +49 155 607 770 77 — we\'re available 24/7.' },
    de: { title: 'City Taxi fragen', placeholder: 'Ihre Frage…', send: 'Senden', close: 'Chat schließen', open: 'Chat starten', you: 'Sie', nudge: 'Neu! Fragen Sie unseren KI-Assistenten – jederzeit.', nudgeClose: 'Schließen', capReached: 'Sie haben das heutige Frage-Limit für unseren KI-Assistenten erreicht. Für alles andere rufen Sie uns an oder schreiben Sie per WhatsApp: +49 155 607 770 77 — rund um die Uhr erreichbar.' },
    fr: { title: 'Demandez à City Taxi', placeholder: 'Votre question…', send: 'Envoyer', close: 'Fermer le chat', open: 'Discuter avec nous', you: 'Vous', nudge: 'Nouveau ! Posez vos questions à notre assistant IA, à tout moment.', nudgeClose: 'Fermer', capReached: 'Vous avez atteint la limite de questions du jour pour notre assistant IA. Pour toute autre demande, appelez-nous ou contactez-nous sur WhatsApp au +49 155 607 770 77 — disponibles 24h/24.' }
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
      return typeof data.reply === 'string' && data.reply.trim() ? data.reply.trim() : null;
    } catch(err){
      return null;
    } finally {
      window.clearTimeout(timeoutId);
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
    let nudgeTimer = null;

    const dismissNudge = () => {
      nudge.classList.remove('chatbot-nudge-visible');
      window.setTimeout(() => { nudge.hidden = true; }, 250);
      window.localStorage.setItem(NUDGE_SEEN_KEY, '1');
      if(nudgeTimer) window.clearTimeout(nudgeTimer);
    };

    const maybeShowNudge = () => {
      if(window.localStorage.getItem(NUDGE_SEEN_KEY)) return;
      if(!panel.hidden) return;
      nudge.hidden = false;
      window.setTimeout(() => nudge.classList.add('chatbot-nudge-visible'), 20);
      nudgeTimer = window.setTimeout(dismissNudge, 30000);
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
      quickRepliesEl.hidden = false;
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

    const hideQuickReplies = () => {
      quickRepliesEl.hidden = true;
    };

    const handleUserQuery = async (text, knownEntry) => {
      if(!text || !text.trim()) return;
      const trimmed = text.trim();
      addMessage(trimmed, 'user');
      inputEl.value = '';
      hideQuickReplies();

      // Quick-reply chips answer instantly from the local knowledge base — no API call needed.
      if(knownEntry){
        window.setTimeout(() => addMessage(knownEntry.answer, 'bot'), 250);
        return;
      }

      setComposerDisabled(true);
      const typingEl = showTyping();

      const capReached = getLlmUsageToday() >= DAILY_LLM_CAP;
      let reply = null;
      if(!capReached){
        reply = await askLLM(trimmed, activeLang, conversationHistory);
      }

      hideTyping(typingEl);
      setComposerDisabled(false);
      inputEl.focus();

      if(reply){
        incrementLlmUsage();
        conversationHistory.push({ role: 'user', content: trimmed });
        conversationHistory.push({ role: 'assistant', content: reply });
        if(conversationHistory.length > 8) conversationHistory = conversationHistory.slice(-8);
        addMessage(reply, 'bot');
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
