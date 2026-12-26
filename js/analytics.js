/* saugok.sutura.lt lankomumo statistika: Google Analytics (GA4) su sutikimo juosta.

   Veikimas toks pat, koks buvo Google Sites puslapyje:
   - kol lankytojas nesutiko, Analytics veikia be slapukų (analytics_storage: denied);
   - paspaudus „Sutinku“, leidžiami Analytics slapukai;
   - pasirinkimas įsimenamas naršyklėje (localStorage), juostą galima vėl atidaryti
     nuoroda poraštėje.
   Reklamos slapukai nenaudojami niekada. */

(function () {
  'use strict';

  var ID = 'G-FK3M8V4J7L';
  var KEY = 'saugok-analytics-consent';

  var TEXT = {
    lt: {
      label: 'Slapukai',
      text: 'Lankomumui skaičiuoti naudojame „Google Analytics“. Jei sutiksite, „Google“ įrašys slapukus jūsų įrenginyje.',
      more: 'Plačiau apie slapukus',
      no: 'Atmesti',
      yes: 'Sutinku',
      settings: 'Slapukų nustatymai'
    },
    en: {
      label: 'Cookies',
      text: 'We use Google Analytics to count visits. If you accept, Google will store cookies on your device.',
      more: 'Cookie policy',
      no: 'Reject',
      yes: 'Accept',
      settings: 'Cookie settings'
    },
    ru: {
      label: 'Файлы cookie',
      text: 'Для подсчёта посещений мы используем Google Analytics. Если вы согласитесь, Google сохранит файлы cookie на вашем устройстве.',
      more: 'Подробнее о файлах cookie',
      no: 'Отклонить',
      yes: 'Принять',
      settings: 'Настройки cookie'
    },
    uk: {
      label: 'Файли cookie',
      text: 'Для підрахунку відвідувань ми використовуємо Google Analytics. Якщо ви погодитеся, Google збереже файли cookie на вашому пристрої.',
      more: 'Докладніше про файли cookie',
      no: 'Відхилити',
      yes: 'Прийняти',
      settings: 'Налаштування cookie'
    }
  };

  var lang = (document.documentElement.lang || 'lt').slice(0, 2);
  var t = TEXT[lang] || TEXT.lt;

  function read() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function save(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {
      /* privatus režimas: pasirinkimas galios tik šiam puslapiui */
    }
  }

  // Ištrina Analytics slapukus (_ga, _ga_XXXX), kai lankytojas atsisako po ankstesnio sutikimo.
  function clearCookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host];
    var parts = host.split('.');
    if (parts.length > 2) {
      domains.push('.' + parts.slice(-2).join('.'));
    }
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) {
        return;
      }
      domains.forEach(function (domain) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' +
          (domain ? '; domain=' + domain : '');
      });
    });
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  var stored = read();

  gtag('consent', 'default', {
    analytics_storage: stored === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('js', new Date());
  gtag('config', ID);

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(tag);

  var banner = null;

  function choose(value) {
    save(value);
    gtag('consent', 'update', { analytics_storage: value });
    if (value === 'denied') {
      clearCookies();
    }
    if (banner) {
      banner.remove();
      banner = null;
    }
  }

  function button(label, className, value) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.textContent = label;
    b.addEventListener('click', function () {
      choose(value);
    });
    return b;
  }

  function showBanner() {
    if (banner) {
      return;
    }
    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', t.label);

    var p = document.createElement('p');
    p.appendChild(document.createTextNode(t.text + ' '));
    var a = document.createElement('a');
    a.href = 'https://policies.google.com/technologies/cookies?hl=' + lang;
    a.rel = 'noopener';
    a.textContent = t.more;
    p.appendChild(a);
    banner.appendChild(p);

    var actions = document.createElement('div');
    actions.className = 'consent__actions';
    actions.appendChild(button(t.no, 'consent__btn', 'denied'));
    actions.appendChild(button(t.yes, 'consent__btn', 'granted'));
    banner.appendChild(actions);

    document.body.appendChild(banner);
  }

  function init() {
    var footer = document.querySelector('.footer');
    if (footer) {
      var p = document.createElement('p');
      var link = document.createElement('button');
      link.type = 'button';
      link.className = 'footer__link';
      link.textContent = t.settings;
      link.addEventListener('click', showBanner);
      p.appendChild(link);
      footer.appendChild(p);
    }
    if (!stored) {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
