// Google Analytics for get.koza-lab.co, in its own property
// ("get.koza-lab.co – apps", G-JNCSY9V7QB). koza-lab.co, balievents.co and the
// other Bali sites are measured elsewhere, so the app pages are kept apart from
// them. Every page loads this file from <head>.
//
// It sends page views, and an "app_store_click" event when a visitor taps a
// link to an app on the App Store; its "app" parameter says which app.
// app_store_click is marked as a key event in that property.
//
// Only on the live host, so local and preview loads are not counted.
(function () {
  if (location.hostname !== 'get.koza-lab.co') return;

  var ID = 'G-JNCSY9V7QB';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);

  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(ga);

  // App Store id -> app, matching the links on the site.
  var APPS = {
    '6760882839': 'gloura',
    '6762292372': 'maxme',
    '6762211945': 'taller',
    '6792304013': 'focusbuddy',
    '6792508570': 'dailybites',
    '6818793293': 'baliguide'
  };

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href*="apps.apple.com"]');
    if (!a) return;
    var id = (a.href.match(/\/id(\d+)/) || [])[1] || '';
    window.gtag('event', 'app_store_click', {
      app: APPS[id] || 'other',
      app_store_id: id,
      link_url: a.href,
      page_language: document.documentElement.lang || ''
    });
  }, true);
})();
