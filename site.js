/* EDEN TRIPS — shared behaviour */
(function(){
  // sticky nav
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function(){ nav.classList.toggle('stuck', window.scrollY > 60); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive:true });
  }

  // mobile menu
  var t = document.getElementById('navtoggle'), l = document.getElementById('navlinks');
  if (t && l) t.addEventListener('click', function(){ l.classList.toggle('open'); });

  // reveal on scroll
  function reveal(){
    document.querySelectorAll('.rv:not(.in)').forEach(function(el){
      if (el.getBoundingClientRect().top < window.innerHeight + 80) el.classList.add('in');
    });
  }
  reveal();
  window.addEventListener('scroll', reveal, { passive:true });
  setTimeout(function(){ document.querySelectorAll('.rv').forEach(function(el){ el.classList.add('in'); }); }, 1200);

  // email capture fallback (remove if using the Klaviyo embed)
  var f = document.getElementById('capform'), ok = document.getElementById('capok');
  if (f && ok) f.addEventListener('submit', function(e){
    e.preventDefault();
    f.style.display = 'none';
    ok.style.display = 'block';
  });
})();
