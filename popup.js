/* EDEN - pop-up de suscripción: ofrece la guía de surf de Brasil (guide/eden-brazil-surf-guide.pdf) a cambio del email.
   Aparece a los 25 s o al bajar media página. Si lo cierran no vuelve por 14 días; si se anotan, nunca más.
   Suscribe a la lista newsletter-web de Klaviyo (window.EDEN.subscribe en tracking.js).
   Para probarlo sin esperar: agregar ?popup=1 a la URL. */
(function(){
  var KEY_CLOSED = 'eden_pop_closed', KEY_DONE = 'eden_pop_done', DAYS = 14, DELAY = 25000, GUIDE = '/guide/eden-brazil-surf-guide.pdf';
  var qs = location.search.indexOf('popup=1') > -1;
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  if (!qs){
    if (get(KEY_DONE)) return;
    var c = +get(KEY_CLOSED); if (c && Date.now() - c < DAYS*864e5) return;
  }

  var css = ''
  + '.epp-ov{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;transition:opacity .35s ease}'
  + '.epp-ov.on{opacity:1}'
  + '.epp{position:relative;width:100%;max-width:460px;max-height:calc(100vh - 40px);overflow:auto;background:#0b0b0b;border:1px solid rgba(253,253,253,.18);border-radius:14px;color:#fff;transform:translateY(14px);transition:transform .35s ease}'
  + '.epp-ov.on .epp{transform:none}'
  + '.epp-ph{position:relative;height:210px;background:url(img/popup-eden.jpg) center/cover}'
  + '.epp-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,#0b0b0b 100%)}'
  + '.epp-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:none;background:rgba(0,0,0,.55);color:#fff;font-size:22px;line-height:36px;cursor:pointer;z-index:2;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'
  + '.epp-sym{position:absolute;right:22px;bottom:-34px;width:84px;z-index:2}'
  + '.epp-bd{padding:6px 32px 30px}'
  + '.epp-eb{font-family:var(--mono);font-size:13px;color:var(--lime);letter-spacing:.04em}'
  + '.epp h2{font-family:var(--disp);font-weight:700;font-size:34px;line-height:1.02;letter-spacing:-.01em;margin-top:12px}'
  + '.epp-sub{font-family:var(--flex);font-size:15px;line-height:1.55;color:rgba(255,255,255,.78);margin-top:12px}'
  + '.epp-f{margin-top:22px;display:grid;gap:10px}'
  + '.epp-f input{height:50px;width:100%;border-radius:8px;border:1.5px solid rgba(255,255,255,.28);background:rgba(255,255,255,.06);color:#fff;padding:0 16px;font-family:var(--mono);font-size:16px;outline:none}'
  + '.epp-f input:focus{border-color:var(--lime)}'
  + '.epp-f input::placeholder{color:rgba(255,255,255,.45)}'
  + '.epp-btn{height:52px;border:none;border-radius:100px;background:var(--lime);color:#000;font-family:var(--mono);font-size:17px;font-weight:500;margin-top:4px;cursor:pointer;transition:opacity .2s}'
  + '.epp-btn:hover{opacity:.9}.epp-btn[disabled]{opacity:.6;cursor:default}'
  + '.epp-get{display:flex;align-items:center;justify-content:center;margin-top:22px;text-decoration:none}'
  + '.epp-err{font-family:var(--mono);font-size:12.5px;color:#ff9b8a;min-height:0}'
  + '.epp-fine{font-family:var(--mono);font-size:11.5px;color:rgba(255,255,255,.45);text-align:center;margin-top:14px;line-height:1.5}'
  + '.epp-fine a{color:rgba(255,255,255,.65);text-decoration:underline}'
  + '.epp-ok{display:none;text-align:center;padding:10px 0 6px}.epp.done .epp-form{display:none}.epp.done .epp-ok{display:block}'
  + '.epp-ok p{font-family:var(--flex);font-size:15px;line-height:1.55;color:rgba(255,255,255,.78);margin-top:10px}'
  + '@media(max-width:640px){.epp-ph{height:150px}.epp-sym{width:64px;bottom:-26px;right:18px}.epp-bd{padding:4px 22px 22px}.epp h2{font-size:29px;margin-top:10px}.epp-sub{font-size:14px;margin-top:10px}.epp-f{margin-top:16px;gap:8px}.epp-f input{height:46px}.epp-btn{height:48px;font-size:16px}.epp-fine{margin-top:10px}}';

  var html = ''
  + '<div class="epp" role="dialog" aria-modal="true" aria-labelledby="eppT">'
  +   '<div class="epp-ph"><button class="epp-x" type="button" aria-label="Close">&times;</button><img class="epp-sym" src="img/sym-ring-lime.png" alt=""></div>'
  +   '<div class="epp-bd">'
  +     '<div class="epp-form">'
  +       '<div class="epp-eb">/ Free travel guide</div>'
  +       '<h2 id="eppT">The Brazil Surf Guide.</h2>'
  +       '<p class="epp-sub">How to get there, what to pack, how the waves work and the Portuguese you\'ll actually use. Yours in one click.</p>'
  +       '<form class="epp-f" novalidate>'
  +         '<input name="first_name" type="text" placeholder="First name" autocomplete="given-name" aria-label="First name">'
  +         '<input name="email" type="email" placeholder="Email" autocomplete="email" aria-label="Email" required>'
  +         '<div class="epp-err" aria-live="polite"></div>'
  +         '<button class="epp-btn" type="submit">Get the guide &#8599;</button>'
  +       '</form>'
  +       '<p class="epp-fine">You\'ll also get EDEN trip news by email. Unsubscribe anytime. <a href="privacy-policy.html">Privacy Policy</a></p>'
  +     '</div>'
  +     '<div class="epp-ok"><div class="epp-eb">/ It\'s yours</div><h2>Welcome to EDEN.</h2><p>Your guide is ready. Save it for the plane.</p><a class="epp-btn epp-get" href="' + GUIDE + '" target="_blank" rel="noopener">Open the guide &#8599;</a></div>'
  +   '</div>'
  + '</div>';

  var shown = false, ov;
  function close(){
    if (!ov) return;
    if (!ov.querySelector('.epp').classList.contains('done')) set(KEY_CLOSED, Date.now());
    ov.classList.remove('on'); document.removeEventListener('keydown', onKey);
    setTimeout(function(){ ov && ov.remove(); ov = null; }, 350);
  }
  function onKey(e){ if (e.key === 'Escape') close(); }
  function show(){
    if (shown) return; shown = true;
    window.removeEventListener('scroll', onScroll);
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    ov = document.createElement('div'); ov.className = 'epp-ov'; ov.innerHTML = html; document.body.appendChild(ov);
    requestAnimationFrame(function(){ ov.classList.add('on'); });
    ov.addEventListener('click', function(e){ if (e.target === ov) close(); });
    ov.querySelector('.epp-x').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    var f = ov.querySelector('form'), err = ov.querySelector('.epp-err'), btn = ov.querySelector('.epp-btn');
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var email = f.email.value.trim(), name = f.first_name.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ err.textContent = 'Please enter a valid email.'; f.email.focus(); return; }
      err.textContent = ''; btn.disabled = true; btn.textContent = 'One second…';
      var done = function(){ set(KEY_DONE, '1'); ov.querySelector('.epp').classList.add('done'); ov.querySelector('.epp-get').focus(); };
      var prof = name ? { first_name: name } : {};
      if (window.EDEN && EDEN.subscribe){
        EDEN.subscribe(email, EDEN.LISTS.newsletter, 'Website popup', prof).then(function(r){
          if (r && (r.ok || r.status === 202)) done(); else throw 0;
        }).catch(function(){ btn.disabled = false; btn.innerHTML = 'Get the guide &#8599;'; err.textContent = 'Something went wrong. Please try again.'; });
      } else { done(); }
      try{ window.fbq && fbq('track','Lead',{content_name:'Website popup'}); window.gtag && gtag('event','generate_lead',{method:'popup'}); }catch(x){}
    });
  }
  function onScroll(){
    var h = document.documentElement.scrollHeight - innerHeight;
    if (h > 0 && scrollY / h > 0.5) show();
  }
  if (qs) { window.addEventListener('load', function(){ setTimeout(show, 300); }); return; }
  setTimeout(show, DELAY);
  window.addEventListener('scroll', onScroll, { passive:true });
})();
