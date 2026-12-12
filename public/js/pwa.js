(() => {
  const heroButton = document.getElementById('installAppHero');
  const footerButton = document.getElementById('installApp');
  const hint = document.getElementById('installHint');
  const buttons = [heroButton, footerButton].filter(Boolean);
  let installation = null;

  const standalone = window.matchMedia('(display-mode: standalone)').matches
    || window.navigator.standalone === true;
  if (standalone) {
    // Already running as the installed app: no install offer needed.
    buttons.forEach(button => { button.hidden = true; });
  }

  const showHint = message => {
    if (!hint) return;
    hint.textContent = message;
    hint.hidden = false;
  };

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installation = event;
    if (!standalone) buttons.forEach(button => { button.hidden = false; });
    if (hint) hint.hidden = true;
  });

  window.addEventListener('appinstalled', () => {
    installation = null;
    buttons.forEach(button => { button.hidden = true; });
    showHint('تم تثبيت تطبيق ببو ماركت على جهازك بنجاح 🎉');
  });

  const install = async () => {
    if (installation) {
      // One tap opens the browser's own install dialog directly.
      const promptEvent = installation;
      installation = null;
      await promptEvent.prompt();
      const result = await promptEvent.userChoice;
      if (result.outcome === 'accepted') {
        buttons.forEach(button => { button.hidden = true; });
      }
      return;
    }
    // No direct install prompt on this browser/device: guide the user.
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    showHint(isIOS
      ? 'لتثبيت التطبيق: اضغط زر المشاركة في المتصفح، ثم اختر «إضافة إلى الشاشة الرئيسية».'
      : 'لتثبيت التطبيق: افتح قائمة المتصفح (⋮) ثم اختر «التثبيت وإنشاء اختصار» أو «تثبيت التطبيق». وإن كان التطبيق مثبّتاً على جهازك فستجده في شاشتك الرئيسية.');
  };

  buttons.forEach(button => button.addEventListener('click', install));

  document.getElementById('shareSite')?.addEventListener('click', async () => {
    const shareData = {
      title: 'ببو ماركت — دنقلا',
      text: 'ببو ماركت في دنقلا 🛺 اطلب من المطاعم والبقالات والصيدليات، ويوصلك طلبك لباب بيتك:',
      url: 'https://babo-market.web.app/',
    };
    if (navigator.share) {
      try { await navigator.share(shareData); return; }
      catch { /* User cancelled or share failed: fall through to WhatsApp. */ }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareData.text} ${shareData.url}`)}`, '_blank', 'noopener');
  });

  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register(new URL('../sw.js', document.currentScript?.src || new URL('js/pwa.js', location.href)).href);
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state !== 'installed' || !navigator.serviceWorker.controller || document.getElementById('updateApp')) return;
          const update = document.createElement('button');
          update.id = 'updateApp'; update.type = 'button'; update.className = 'app-update';
          update.textContent = 'يتوفر تحديث للموقع — إعادة تحميل';
          update.addEventListener('click', () => location.reload());
          document.body.append(update);
        });
      });
    } catch { /* Browsing and contact actions remain usable if offline support is unavailable. */ }
  });
})();
