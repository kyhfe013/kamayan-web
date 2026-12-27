'use strict';
const params = new URLSearchParams(window.location.search);
const nm = params.get('from') === 'nm' || document.body.dataset.audience === 'nm';
const first = !nm && (params.get('from') === 'first' || document.body.dataset.audience === 'first');
if (first) {
  document.querySelectorAll('[data-service-link]').forEach(a => { a.href = '/meta-analyzer/line/first/'; });
  document.querySelectorAll('a[data-context-link]').forEach(a => { const u = new URL(a.href); u.searchParams.set('from','first'); a.href=u.href; });
  document.querySelectorAll('.related a[href$="/nm/"]').forEach(a => a.remove());
}
if (nm) {
  document.querySelectorAll('[data-service-link]').forEach(a => { a.href = '/meta-analyzer/line/nm/'; });
  document.querySelectorAll('a[data-context-link]').forEach(a => { const u = new URL(a.href); u.searchParams.set('from','nm'); a.href=u.href; });
}
const area = document.querySelector('#share-text');
const status = document.querySelector('#share-status');
document.querySelector('#copy-guide')?.addEventListener('click', async () => {
  try { if (!navigator.clipboard?.writeText) throw new Error('unsupported'); await navigator.clipboard.writeText(area.value); status.textContent='案内文とURLをコピーしました。'; }
  catch { area.focus(); area.select(); status.textContent='案内文を選択しました。コピーしてお使いください。'; }
});
document.querySelector('#share-guide')?.addEventListener('click', async () => {
  if (!navigator.share) { area.focus(); area.select(); status.textContent='この端末では共有機能が使えません。案内文をコピーしてお使いください。'; return; }
  try { await navigator.share({title:'メタアナライザーのご案内',text:area.value}); status.textContent='共有操作を終了しました。'; }
  catch(e) { status.textContent=e.name==='AbortError' ? '共有をキャンセルしました。' : '共有できませんでした。案内文をコピーしてお使いください。'; }
});
