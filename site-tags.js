// Count only visits to the public site, excluding embedded Lコンシェル previews.
if (location.origin === 'https://web.kamayancoach.com' && window.top === window.self) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const container = document.createElement('script');
  container.async = true;
  container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-N9PZF7QB';
  document.head.appendChild(container);
}
