(() => {
  const id = 'G-KXJL78V84N';
  const key = 'portfolio:analytics';
  const en = document.documentElement.lang === 'en';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  function start() {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false, cookie_domain:location.hostname, cookie_path:'/portfolio/', page_location:location.origin + location.pathname});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  const box = document.createElement('aside');
  box.style.cssText = 'position:fixed;bottom:12px;left:12px;max-width:min(360px,calc(100vw - 24px));padding:14px;box-sizing:border-box;background:#202120;color:white;border-radius:12px;font:14px/1.45 system-ui;z-index:9999;box-shadow:0 2px 18px #0003';
  box.textContent = en ? 'Allow Google Analytics cookies to measure visits and page use? You can change this in the footer.' : 'Permitir cookies do Google Analytics para medir visitas e uso das páginas? Você pode mudar sua escolha no rodapé.';
  const info = document.createElement('a');
  info.href = 'https://policies.google.com/technologies/partner-sites';
  info.textContent = en ? ' How Google uses data' : ' Como o Google usa os dados';
  info.style.cssText = 'color:white;text-decoration:underline';
  box.append(info, document.createElement('br'));
  function button(parent, label, action) {
    const b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'cursor:pointer;margin:8px 8px 0 0;border:1px solid currentColor;border-radius:8px;padding:6px 12px;font:14px system-ui;color:inherit;background:transparent';
    b.onclick = action;
    parent.append(b);
  }
  function save(value) {
    try { localStorage.setItem(key, value); } catch {}
    box.hidden = true;
    const previous = choice;
    choice = value;
    if (value === 'yes' && previous !== 'yes') start();
    if (value === 'no' && previous === 'yes') {
      window['ga-disable-' + id] = true;
      for (const cookie of ['_ga','_ga_KXJL78V84N']) {
        document.cookie = cookie + '=; Max-Age=0; Path=/portfolio/; Domain=' + location.hostname;
      }
      location.reload();
    }
  }
  button(box, en ? 'Decline' : 'Recusar', () => save('no'));
  button(box, en ? 'Accept' : 'Aceitar', () => save('yes'));
  button(document.querySelector('footer') || document.body, 'Cookies', () => { box.hidden = false; });
  box.hidden = choice === 'yes' || choice === 'no';
  document.body.append(box);
  if (choice === 'yes') start();
})();
