(function(){
  /* Menu mobile + sous-menus au clic/clavier */
  var bm=document.getElementById('bouton-menu'),menu=document.getElementById('menu');
  bm.addEventListener('click',function(){var o=menu.classList.toggle('ouvert');bm.setAttribute('aria-expanded',o);});
  document.querySelectorAll('.sous-menu>button').forEach(function(b){
    b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.sous-menu>button').forEach(function(b){b.setAttribute('aria-expanded','false');});});

  /* Vidéo : pause par défaut si l'utilisateur préfère moins d'animation, bouton pause toujours disponible */
  var v=document.getElementById('video-hero'),p=document.getElementById('pause-video');
  function etat(pause){p.setAttribute('aria-pressed',pause);p.textContent=pause?'Lancer la vidéo':'Mettre la vidéo en pause';}
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){v.pause();v.removeAttribute('autoplay');etat(true);}
  p.addEventListener('click',function(){if(v.paused){v.play();etat(false);}else{v.pause();etat(true);}});

  /* Bandeau cookies – à remplacer par une solution dédiée (Tarteaucitron, Klaro, Axeptio…) */
  var k='choix-cookies',b=document.getElementById('cookies');
  function lire(){try{return localStorage.getItem(k);}catch(e){return null;}}
  function ecrire(x){try{localStorage.setItem(k,x);}catch(e){}b.hidden=true;}
  if(!lire())b.hidden=false;
  document.getElementById('c-accepter').onclick=function(){ecrire('accepte');/* charger ici les scripts tiers */};
  document.getElementById('c-refuser').onclick=function(){ecrire('refuse');};
  document.getElementById('gerer-cookies').onclick=function(){b.hidden=false;};
})();