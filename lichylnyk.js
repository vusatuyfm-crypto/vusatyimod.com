/* Лічильник переглядів сайту (сервіс GoatCounter): без cookies, без імен і адрес відвідувачів.
   Дивитися: https://vusatyimod.goatcounter.com
   Не рахувати свої заходи з цього пристрою: відкрити https://vusatyimod.com/#ne-rakhuvaty , рахувати знову: #rakhuvaty */
(function () {
  var d = document, n = navigator, h = location.hash;
  try {
    if (h === '#ne-rakhuvaty') { localStorage.setItem('skipgc', 't'); alert('Готово: заходи з цього пристрою більше не рахуються.'); }
    if (h === '#rakhuvaty') { localStorage.removeItem('skipgc'); alert('Готово: заходи з цього пристрою знову рахуються.'); }
    if (localStorage.getItem('skipgc') === 't') return;
  } catch (e) {}
  if (!/^(www\.)?vusatyimod\.com$/.test(location.hostname) || window.top !== window.self) return;
  function raz() {
    var c = d.querySelector('link[rel="canonical"]'), v = {
      p: c ? new URL(c.href).pathname : location.pathname, r: d.referrer, t: d.title,
      s: screen.width, b: n.webdriver ? 153 : 0, q: location.search, rnd: Math.random().toString(36).slice(2, 7)
    }, a = [], k;
    for (k in v) if (v[k] !== '') a.push(k + '=' + encodeURIComponent(v[k]));
    var u = 'https://vusatyimod.goatcounter.com/count?' + a.join('&');
    if (!(n.sendBeacon && n.sendBeacon(u))) new Image().src = u;
  }
  if (d.visibilityState === 'visible') raz();
  else d.addEventListener('visibilitychange', function f() {
    if (d.visibilityState !== 'visible') return;
    d.removeEventListener('visibilitychange', f); raz();
  });
})();
