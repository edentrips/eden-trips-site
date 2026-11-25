/* EDEN TRIPS - medición y Klaviyo, compartido por todas las páginas
   Meta Pixel 1102893428002780 · GA4 G-MD4TPJE70R · Klaviyo XTcJQQ */
(function(){
  var PIXEL_ID = '1102893428002780', GA4_ID = 'G-MD4TPJE70R', KLAVIYO_KEY = 'XTcJQQ';

  /* Meta Pixel */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID); fbq('track', 'PageView');

  /* Google Analytics 4 */
  var g = document.createElement('script'); g.async = true;
  g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', GA4_ID);

  /* Klaviyo: formularios (popup 10% off) y seguimiento del sitio */
  var k = document.createElement('script'); k.async = true;
  k.src = 'https://static.klaviyo.com/onsite/js/' + KLAVIYO_KEY + '/klaviyo.js?company_id=' + KLAVIYO_KEY;
  document.head.appendChild(k);

  /* Helpers para los formularios del sitio */
  var H = { 'Content-Type':'application/vnd.api+json', 'Accept':'application/vnd.api+json', 'revision':'2024-10-15' };
  function post(path, body){
    return fetch('https://a.klaviyo.com/client/' + path + '/?company_id=' + KLAVIYO_KEY,
      { method:'POST', headers:H, body:JSON.stringify(body), keepalive:true });
  }
  window.EDEN = {
    LISTS: { newsletter: 'UYg88D' },
    /* Alta a una lista con consentimiento de email */
    subscribe: function(email, listId, source, profile){
      var attrs = Object.assign({ email: email }, profile || {});
      return post('subscriptions', { data:{ type:'subscription', attributes:{ custom_source: source,
        profile:{ data:{ type:'profile', attributes: attrs } } },
        relationships:{ list:{ data:{ type:'list', id: listId } } } } });
    },
    /* Evento en el perfil (ej. "Booking Form Submitted") */
    event: function(name, email, props, value, profile){
      var attrs = Object.assign({ email: email }, profile || {});
      var a = { properties: props || {}, metric:{ data:{ type:'metric', attributes:{ name: name } } },
        profile:{ data:{ type:'profile', attributes: attrs } } };
      if (value != null) a.value = value;
      return post('events', { data:{ type:'event', attributes: a } });
    }
  };
})();
