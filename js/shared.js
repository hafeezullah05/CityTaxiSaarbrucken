(function(){
  const CTS = window.CTS = window.CTS || {};
  const LANG_KEY = 'cts_lang';
  const THEME_KEY = 'cts_theme';

  const langListeners = [];

  const getDictionaries = () => window.CTS_I18N || {};

  const isValidLang = (lang) => {
    if(!lang) return false;
    const dictionaries = getDictionaries();
    return Object.prototype.hasOwnProperty.call(dictionaries, lang);
  };

  CTS.getLang = function(defaultLang = 'en'){
    if(CTS._lang) return CTS._lang;
    const dictionaries = getDictionaries();
    const params = new URLSearchParams(window.location.search);
    const fromParam = params.get('lang');
    if(isValidLang(fromParam)){
      CTS._lang = fromParam;
      localStorage.setItem(LANG_KEY, fromParam);
      return CTS._lang;
    }
    const stored = localStorage.getItem(LANG_KEY);
    if(isValidLang(stored)){
      CTS._lang = stored;
      return CTS._lang;
    }
    CTS._lang = defaultLang;
    return CTS._lang;
  };

  CTS.setLang = function(lang){
    CTS._lang = lang;
    localStorage.setItem(LANG_KEY, lang);
  };

  CTS.getDict = function(lang){
    const dictionaries = window.CTS_I18N || {};
    return dictionaries[lang] || dictionaries.en || {};
  };

  CTS.onLangChange = function(fn){
    if(typeof fn === 'function') langListeners.push(fn);
  };

  CTS.emitLangChange = function(lang, dict){
    langListeners.forEach(listener => {
      try{ listener(lang, dict); }
      catch(err){ console.error('[CTS] language listener failed', err); }
    });
  };

  CTS.applyTranslations = function({ lang, textIds = [], htmlIds = [], placeholderIds = {}, selectId, custom = {}, defaultLang = 'en' }){
    const activeLang = lang || CTS.getLang(defaultLang);
    const dict = CTS.getDict(activeLang);

    textIds.forEach(id => {
      const el = document.getElementById(id);
      if(el && dict[id]) el.textContent = dict[id];
    });

    htmlIds.forEach(id => {
      const el = document.getElementById(id);
      if(!el || !dict[id]) return;
      if(el.hasAttribute('data-allow-html')) el.innerHTML = dict[id];
      else el.textContent = dict[id];
    });

    Object.entries(placeholderIds).forEach(([elementId, key]) => {
      const el = document.getElementById(elementId);
      if(el && dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    if(selectId){
      const select = document.getElementById(selectId);
      if(select && select.options.length >= 2){
        if(dict.option_day) select.options[0].text = dict.option_day;
        if(dict.option_night) select.options[1].text = dict.option_night;
      }
    }

    Object.entries(custom).forEach(([id, renderer]) => {
      const el = document.getElementById(id);
      if(el && typeof renderer === 'function') renderer(el, dict);
    });

    document.documentElement.setAttribute('lang', activeLang);
    CTS.emitLangChange(activeLang, dict);
    return dict;
  };

  CTS.initLanguage = function(options = {}){
    const {
      groupSelector = '#langGroup .chip',
      defaultLang = 'en',
      textIds,
      htmlIds,
      placeholderIds,
      selectId,
      custom,
      onApply
    } = options;

    let currentLang = CTS.getLang(defaultLang);

    const apply = (lang) => {
      currentLang = lang;
      CTS.setLang(lang);
      try{
        const url = new URL(window.location.href);
        if(lang === defaultLang){
          url.searchParams.delete('lang');
        } else {
          url.searchParams.set('lang', lang);
        }
        window.history.replaceState({}, '', url);
      }catch(err){
        console.error('[CTS] unable to update lang param', err);
      }
      const dict = CTS.applyTranslations({ lang, textIds, htmlIds, placeholderIds, selectId, custom, defaultLang });
      if(typeof onApply === 'function') onApply(lang, dict);
    };

    apply(currentLang);

    document.querySelectorAll(groupSelector).forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
      btn.addEventListener('click', (event) => {
        const target = event.currentTarget;
        if(!target || !target.dataset.lang) return;
        const newLang = target.dataset.lang;
        if(newLang === currentLang) return;
        apply(newLang);
        document.querySelectorAll(groupSelector).forEach(b => b.classList.toggle('active', b.dataset.lang === newLang));
      });
    });
  };

  CTS.setYear = function(id){
    const el = document.getElementById(id);
    if(el) el.textContent = String(new Date().getFullYear());
  };

  CTS.applyCopyright = function(id, dict){
    const el = document.getElementById(id);
    if(el && dict && dict.copyright_text){
      el.textContent = dict.copyright_text.replace('{year}', new Date().getFullYear());
    }
  };

  CTS.initThemeToggle = function(buttonId){
    const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    document.body.classList.toggle('light', savedTheme === 'light');
    const btn = document.getElementById(buttonId);
    btn?.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light');
      localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
    });
  };

  CTS.initHamburger = function(hamburgerId, menuId){
    const burger = document.getElementById(hamburgerId);
    const menu = document.getElementById(menuId);
    burger?.addEventListener('click', () => menu?.classList.toggle('active'));
    menu?.addEventListener('click', (event) => {
      if(event.target.closest('a')) menu.classList.remove('active');
    });
  };

  CTS.initSmoothScroll = function({ linksSelector, headerSelector }){
    const header = headerSelector ? document.querySelector(headerSelector) : null;
    document.querySelectorAll(linksSelector).forEach(link => {
      const href = link.getAttribute('href');
      if(!href || !href.startsWith('#')) return;
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const target = document.querySelector(href);
        if(!target) return;
        const offset = (header?.offsetHeight || 70) + 10;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      });
    });
  };

  CTS.observeSections = function({ sectionIds = [], linksSelector, headerSelector }){
    const sections = sectionIds.map(id => document.getElementById(id.replace('#','')) || document.querySelector(id)).filter(Boolean);
    const links = Array.from(document.querySelectorAll(linksSelector));
    if(!sections.length || !links.length) return;
    const header = headerSelector ? document.querySelector(headerSelector) : null;
    const update = () => {
      const y = window.scrollY + (header?.offsetHeight || 70) + 20;
      let current = null;
      sections.forEach(sec => {
        if(sec.offsetTop <= y) current = sec.id;
      });
      links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  };

  CTS.initRevealObserver = function(selector = '.reveal'){
    const nodes = document.querySelectorAll(selector);
    if(!nodes.length) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    nodes.forEach(node => observer.observe(node));
  };

  CTS.initParallax = function(){
    const targets = document.querySelectorAll('[data-parallax-img]');
    if(!targets.length) return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const active = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          active.add(entry.target);
        } else {
          active.delete(entry.target);
          entry.target.style.transform = 'translate3d(0,0,0)';
        }
      });
    }, { rootMargin: '10% 0px 10% 0px' });
    targets.forEach(el => observer.observe(el));
    let ticking = false;
    const update = () => {
      const mid = (window.innerHeight || document.documentElement.clientHeight) / 2;
      active.forEach(el => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const progress = (center - mid) / mid;
        const speed = parseFloat(el.getAttribute('data-parallax-img')) || 0.15;
        el.style.transform = `translate3d(0, ${(-progress * 120 * speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    const onScroll = () => {
      if(!ticking){
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
  };

  CTS.initCookieBanner = function({ bannerId = 'cookie', fabId = 'fab', raiseClass = 'fab-raised' } = {}){
    const banner = document.getElementById(bannerId);
    if(!banner) return;
    const fab = document.getElementById(fabId);

    const show = () => {
      banner.classList.remove('cookie-hidden');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        banner.classList.add('is-visible');
        if(fab && raiseClass) fab.classList.add(raiseClass);
      }));
    };

    const hide = () => {
      banner.classList.remove('is-visible');
      if(fab && raiseClass) fab.classList.remove(raiseClass);
      banner.addEventListener('transitionend', () => banner.classList.add('cookie-hidden'), { once: true });
    };

    if(localStorage.getItem('cts_cookies')){
      banner.classList.add('cookie-hidden');
    } else {
      setTimeout(show, 700);
    }

    document.getElementById('acceptCookies')?.addEventListener('click', () => { localStorage.setItem('cts_cookies','accepted'); hide(); });
    document.getElementById('declineCookies')?.addEventListener('click', () => { localStorage.setItem('cts_cookies','declined'); hide(); });
    document.getElementById('essentialsCookies')?.addEventListener('click', () => { localStorage.setItem('cts_cookies','essentials'); hide(); });
  };

  CTS.initFab = function({ fabId = 'fab', mainId = 'fabMain', minimizedClass = 'minimized' } = {}){
    const fab = document.getElementById(fabId);
    const main = document.getElementById(mainId);
    if(!fab || !main) return;
    fab.classList.remove(minimizedClass);
    main.addEventListener('click', () => fab.classList.toggle(minimizedClass));
    document.addEventListener('click', (event) => {
      if(!fab.contains(event.target) && !fab.classList.contains(minimizedClass)){
        fab.classList.add(minimizedClass);
      }
    });
    document.addEventListener('keydown', (event) => {
      if(event.key === 'Escape' && !fab.classList.contains(minimizedClass)){
        fab.classList.add(minimizedClass);
      }
    });
  };

  CTS.lazyLoad = function(selector){
    document.querySelectorAll(selector).forEach(el => {
      const src = el.getAttribute('data-src');
      if(src){
        el.setAttribute('src', src);
        el.removeAttribute('data-src');
      }
    });
  };

  CTS.initLazyMaps = function(selector){
    const containers = document.querySelectorAll(selector || '.map-container');
    if(!containers.length) return;

    const loadFrame = (container) => {
      const frame = container.querySelector('iframe');
      if(!frame) return;
      const onLoad = () => container.classList.add('is-loaded');
      frame.addEventListener('load', onLoad, { once: true });
      const lazySrc = frame.getAttribute('data-src');
      if(lazySrc){
        frame.src = lazySrc;
        frame.removeAttribute('data-src');
      }
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          loadFrame(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '300px 0px' });

    containers.forEach(c => observer.observe(c));
  };

  CTS.initScrollToTop = function(btnId){
    const btn = document.getElementById(btnId);
    if(!btn) return;
    window.addEventListener('scroll', () => {
      if(window.pageYOffset > 300) btn.classList.add('is-visible');
      else btn.classList.remove('is-visible');
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  };

  CTS.initSlideshow = function({ containerId, interval = 2500 } = {}){
    const container = document.getElementById(containerId);
    if(!container) return;
    const frames = Array.from(container.querySelectorAll('.slide-image'));
    if(frames.length <= 1) return;
    let index = 0;
    setInterval(() => {
      frames[index].classList.remove('active');
      index = (index + 1) % frames.length;
      frames[index].classList.add('active');
    }, interval);
  };

  CTS.formatCurrency = function(value){
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(value);
  };

  CTS.renderCookieNotice = function(el, dict){
    if(!el || !dict) return;
    const parts = [
      dict.cookie_text || '',
      ' ',
      dict.cookie_link1 || '',
      ', ',
      dict.cookie_link2 || '',
      ' ',
      dict.cookie_link3 || '',
      ' ',
      dict.cookie_link4 || '',
      '.'
    ];
    const linkTargets = { 2: 'privacy.html', 4: 'imprint.html', 8: 'privacy.html' };
    const fragment = document.createDocumentFragment();
    parts.forEach((part, index) => {
      if(!part) return;
      if(linkTargets[index]){
        const link = document.createElement('a');
        link.href = linkTargets[index];
        link.textContent = part;
        fragment.appendChild(link);
        return;
      }
      fragment.appendChild(document.createTextNode(part));
    });
    el.replaceChildren(fragment);
  };
})();
