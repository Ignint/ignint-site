(function () {
  var css = [
    'html{scrollbar-gutter:stable}',
    '.site-nav{position:sticky;top:0;z-index:10;background:rgba(11,14,20,.88);backdrop-filter:blur(12px);border-bottom:1px solid rgba(238,242,247,.10);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:20px}',
    '.site-nav-inner{max-width:680px;margin:0 auto;padding:12px 20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px}',
    '.nav-brand{color:#eef2f7;font-size:14.5px;font-weight:600;text-decoration:none;letter-spacing:-.01em}',
    '.nav-links{display:flex;flex-wrap:wrap;align-items:center;gap:14px;font-size:13.5px}',
    '.nav-links a{color:rgba(238,242,247,.66);text-decoration:none;font-weight:500}',
    '.nav-links a:hover,.nav-links a.active{color:#eef2f7}',
    '.nav-logo{height:24px;width:auto;display:block}',
  ].join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var links = [
    { label: 'Home', href: 'https://ignint.net/', match: '/' },
    { label: 'SpoolTrack', href: 'https://ignint.net/spooltrack/', match: '/spooltrack/' },
    { label: 'Privacy', href: 'https://ignint.net/spooltrack/privacy/', match: '/spooltrack/privacy/' },
    { label: 'Support', href: 'mailto:tyler@ignint.net' },
    { label: 'Facebook', href: 'https://www.facebook.com/p/Ignint-Industries-61595378214498/', external: true },
    // { label: 'TikTok', href: 'YOUR_TIKTOK_URL', external: true },
  ];

  var path = window.location.pathname;
  if (!path.endsWith('/')) path += '/';

  var nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Primary');

  var inner = document.createElement('div');
  inner.className = 'site-nav-inner';

  var brand = document.createElement('a');
  brand.className = 'nav-brand';
  brand.href = 'https://ignint.net/';
  var logo = document.createElement('img');
  logo.src = '/logo.svg';
  logo.alt = 'Ignint Industries';
  logo.className = 'nav-logo';
  brand.appendChild(logo);

  var row = document.createElement('div');
  row.className = 'nav-links';

  links.forEach(function (item) {
    var a = document.createElement('a');
    a.href = item.href;
    a.textContent = item.label;
    if (item.external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    if (item.match && path === item.match) {
      a.className = 'active';
    }
    row.appendChild(a);
  });

  inner.appendChild(brand);
  inner.appendChild(row);
  nav.appendChild(inner);
  document.body.prepend(nav);
})();
