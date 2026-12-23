// Count only visits to the public site, excluding embedded Lコンシェル previews.
if (location.origin === 'https://web.kamayancoach.com' && window.top === window.self) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const container = document.createElement('script');
  container.async = true;
  container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-N9PZF7QB';
  document.head.appendChild(container);
}

// Report only ordinal positions on the public LP. No text, URL parameters or visitor IDs.
if (location.origin === 'https://web.kamayancoach.com' && window.top === window.self &&
    !location.pathname.startsWith('/meta-analyzer/line/guide') && !window.lpMetricsReady) {
  window.lpMetricsReady = true;
  function observePage() {
    const sent = new Set();
    function once(name) {
      if (sent.has(name)) return;
      sent.add(name);
      function gtag() { window.dataLayer.push(arguments); }
      gtag('event', name, {send_to: 'G-7G6LBTSQ0Y'});
    }
    once('lp_measured');
    const headings = Array.from(document.querySelectorAll('h1,h2')).slice(0, 40);
    const targets = new Set(['forms.gle', 'pro.form-mailer.jp', 'docs.google.com', 'lin.ee', 'line-harness.kamayan-lh.workers.dev', 'liff.line.me']);
    const buttons = Array.from(document.querySelectorAll('a[href]')).filter(a => targets.has(a.hostname)).slice(0, 40);
    const events = new Map();
    headings.forEach((el,i) => events.set(el, 'lp_section_' + (i + 1)));
    buttons.forEach((el,i) => {
      const seen = 'lp_seen_' + (i + 1);
      events.set(el, seen);
      el.addEventListener('click', () => {
        once(seen);
        once('lp_tap_' + (i + 1));
        once('lp_action');
      }, {passive:true});
    });
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const item of entries) {
        if (item.isIntersecting && item.intersectionRatio >= 0.25) {
          once(events.get(item.target));
          observer.unobserve(item.target);
        }
      }
    }, {threshold:0.25});
    events.forEach((_, el) => observer.observe(el));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observePage, {once:true});
  else observePage();
}
