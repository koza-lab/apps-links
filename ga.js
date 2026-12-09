// Google Analytics for get.koza-lab.co, in the same property as koza-lab.co
// ("koza-lab.co", G-NQNFNX2HH2), so both sites are read in one place; the
// Hostname dimension tells them apart. Every page loads this file from <head>.
//
// It sends page views, and an "app_store_click" event when a visitor taps a
// link to an app on the App Store. Mark app_store_click as a key event in
// GA (Admin > Events) to count it as a conversion.
//
// Only on the live host, so local and preview loads are not counted.
(function () {
  if (location.hostname !== 'get.koza-lab.co') return;

  var ID = 'G-NQNFNX2HH2';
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
