(() => {
  const footer = document.querySelector('footer');
  if (footer) {
    const note = document.createElement('a');
    note.href = 'https://www.cloudflare.com/web-analytics/';
    note.textContent = document.documentElement.lang === 'en'
      ? 'Privacy · Cookieless analytics by Cloudflare'
      : 'Privacidade · Estatísticas sem cookies pela Cloudflare';
    note.style.cssText = 'display:block;font:12px/1.5 system-ui;margin-top:12px;color:inherit;text-decoration:underline';
    footer.append(note);
  }

  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', '{"token": "766c20dc28e74c0ea089bc9fa0a33998"}');
  document.body.append(beacon);
})();
