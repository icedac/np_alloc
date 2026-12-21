(function () {
  'use strict';

  // Public GitHub Pages only. Local previews and arbitrary hosts never collect data.
  var allowedHosts = new Set(['2lab-ai.github.io', 'icedac.github.io']);
  if (window.location.protocol !== 'https:' || !allowedHosts.has(window.location.hostname.toLowerCase())) return;
  if (window.__personalGa4Loaded) return;
  window.__personalGa4Loaded = true;

  var measurementId = 'G-R7C8CHD45C';
  var dataLayer = window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  var pageLocation = window.location.origin + window.location.pathname;
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: true,
    page_location: pageLocation,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(script);
}());
