// DSA — movimentos do site
(function(){
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var topo = document.querySelector('.topo');
  function rolar(){ if(topo) topo.classList.toggle('rolou', window.scrollY > 40); }
  window.addEventListener('scroll', rolar, {passive:true}); rolar();

  // menu do celular
  var hamb = document.querySelector('.hamb');
  if(hamb){
    hamb.addEventListener('click', function(){
      var a = document.body.classList.toggle('menu-aberto');
      hamb.setAttribute('aria-expanded', a ? 'true' : 'false');
    });
    document.querySelectorAll('.menu a').forEach(function(l){ l.addEventListener('click', function(){ document.body.classList.remove('menu-aberto'); }); });
  }

  // aparecer ao rolar
  var itens = document.querySelectorAll('.surge, .fio');
  if('IntersectionObserver' in window && !calmo){
    var obs = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('visto'); obs.unobserve(e.target); } });
    }, {threshold:.15, rootMargin:'0px 0px -40px 0px'});
    itens.forEach(function(i){ obs.observe(i); });
  } else { itens.forEach(function(i){ i.classList.add('visto'); }); }

  // folhas da logo acompanham a rolagem e o mouse
  var folhas = document.querySelector('.folhas');
  if(folhas && !calmo){
    var mx = 0, my = 0;
    window.addEventListener('mousemove', function(e){ mx = (e.clientX / innerWidth - .5); my = (e.clientY / innerHeight - .5); }, {passive:true});
    (function anda(){
      var s = window.scrollY;
      folhas.style.transform = 'translate(' + (mx * -24) + 'px, calc(-50% + ' + (s * .25 + my * -24) + 'px))';
      requestAnimationFrame(anda);
    })();
  }

  // cartões inclinam de leve com o mouse
  if(!calmo && matchMedia('(hover:hover)').matches){
    document.querySelectorAll('.cartao').forEach(function(c){
      c.addEventListener('mousemove', function(e){
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'translateY(-8px) rotateX(' + (y * -6) + 'deg) rotateY(' + (x * 6) + 'deg)';
      });
      c.addEventListener('mouseleave', function(){ c.style.transform = ''; });
    });
  }

  // pontos de luz subindo devagar na abertura (como pólen)
  var tela = document.querySelector('.particulas');
  if(tela && !calmo){
    var ctx = tela.getContext('2d'), pts = [], cores = ['#CADB36','#F4C35A','#E18626'];
    function medir(){ tela.width = tela.offsetWidth * devicePixelRatio; tela.height = tela.offsetHeight * devicePixelRatio; }
    medir(); addEventListener('resize', medir);
    for(var i = 0; i < 46; i++) pts.push({x:Math.random(), y:Math.random(), r:Math.random() * 2.2 + .6, v:Math.random() * .0006 + .0002, f:Math.random() * 6, c:cores[i % 3]});
    (function desenha(){
      ctx.clearRect(0, 0, tela.width, tela.height);
      pts.forEach(function(p){
        p.y -= p.v; p.f += .01; if(p.y < -0.02){ p.y = 1.02; p.x = Math.random(); }
        var x = (p.x + Math.sin(p.f) * .01) * tela.width, y = p.y * tela.height;
        ctx.globalAlpha = .25 + Math.sin(p.f) * .2; ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(x, y, p.r * devicePixelRatio, 0, 6.3); ctx.fill();
      });
      requestAnimationFrame(desenha);
    })();
  }

  // troca de página suave
  document.querySelectorAll('a[href$=".html"]').forEach(function(l){
    l.addEventListener('click', function(e){
      if(e.metaKey || e.ctrlKey || l.target === '_blank') return;
      e.preventDefault(); document.body.classList.add('saindo');
      setTimeout(function(){ location.href = l.href; }, 280);
    });
  });
  window.addEventListener('pageshow', function(){ document.body.classList.remove('saindo'); });

  var ano = document.getElementById('ano'); if(ano) ano.textContent = new Date().getFullYear();
})();
