/* EDEN — gallery lightbox + click-to-play videos. */
(function(){
  document.querySelectorAll('.vsl[data-src]').forEach(function(b){
    b.addEventListener('click', function(){
      if (b.querySelector('video')) return;
      var v = document.createElement('video');
      v.src = b.dataset.src; v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = 'auto';
      b.appendChild(v); v.play && v.play().catch(function(){});
    });
  });
  document.querySelectorAll('.vsl[data-video]').forEach(function(b){
    b.addEventListener('click', function(){
      if (b.querySelector('iframe') || !b.dataset.video) return;
      var f = document.createElement('iframe');
      f.src = b.dataset.video; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
      b.appendChild(f);
    });
  });
})();
/* EDEN — gallery lightbox. Any <button class="g" data-full="img.jpg"> inside .gallery opens it. */
(function(){
  var items = [].slice.call(document.querySelectorAll('.gallery .g[data-full]'));
  if (!items.length) return;
  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<img alt=""><button class="lb-x" aria-label="Close">✕</button><button class="lb-p" aria-label="Previous">←</button><button class="lb-n" aria-label="Next">→</button><div class="lb-c"></div>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), cap = lb.querySelector('.lb-c'), i = 0;
  function show(n){ i = (n + items.length) % items.length; img.src = items[i].dataset.full; cap.textContent = (i+1) + ' / ' + items.length; }
  items.forEach(function(el, n){ el.addEventListener('click', function(){ show(n); lb.classList.add('open'); }); });
  lb.querySelector('.lb-x').onclick = function(){ lb.classList.remove('open'); };
  lb.querySelector('.lb-p').onclick = function(){ show(i-1); };
  lb.querySelector('.lb-n').onclick = function(){ show(i+1); };
  lb.addEventListener('click', function(e){ if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', function(e){
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowLeft') show(i-1);
    if (e.key === 'ArrowRight') show(i+1);
  });
})();
