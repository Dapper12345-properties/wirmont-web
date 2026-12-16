(function(){
  // header style on scroll
  var h=document.querySelector('header.site');
  if(h && !h.classList.contains('light')){
    var onS=function(){h.classList.toggle('solid',window.scrollY>40)};
    onS();window.addEventListener('scroll',onS,{passive:true});
  }
  // mobile nav
  var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);if(o&&h)h.classList.add('solid')});
    n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open')})});
  }
  // reveal on scroll
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  } else els.forEach(function(e){e.classList.add('in')});
  // forms: send to Netlify without leaving the page
  document.querySelectorAll('form[data-ajax]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var btn=f.querySelector('button[type=submit]'),txt=btn.innerHTML,err=f.querySelector('.form-err');
      btn.disabled=true;btn.innerHTML=f.dataset.sending||'…';if(err)err.hidden=true;
      fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
        .then(function(r){if(!r.ok)throw new Error(r.status);
          var ok=document.getElementById(f.dataset.ok);f.hidden=true;if(ok){ok.hidden=false;ok.scrollIntoView({behavior:'smooth',block:'center'})}})
        .catch(function(){btn.disabled=false;btn.innerHTML=txt;if(err)err.hidden=false});
    });
  });
  // year
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
