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
  document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(function(l){
    l.addEventListener('click', function(e){
      if(e.metaKey || e.ctrlKey || l.target === '_blank') return;
      e.preventDefault(); document.body.classList.add('saindo');
      setTimeout(function(){ location.href = l.href; }, 280);
    });
  });
  window.addEventListener('pageshow', function(){ document.body.classList.remove('saindo'); });

  var ano = document.getElementById('ano'); if(ano) ano.textContent = new Date().getFullYear();
})();

// Site em telas (07/12/2026, pedido do Daniel): no computador cada parte ocupa a tela inteira e troca no clique, sem rolagem
(function(){
  var main = document.querySelector('main');
  var telas = main ? [].slice.call(main.querySelectorAll(':scope > section[data-tela]')) : [];
  if(telas.length < 2) return;
  var grande = function(){ return innerWidth >= 1024 && innerHeight >= 560; };
  if(!grande()) return;
  var b = document.body, topo = document.querySelector('.topo'), rod = document.querySelector('.rodape');
  b.classList.add('telas');
  // a faixa de palavras vai para a segunda tela; o rodapé entra na última
  var faixa = main.querySelector(':scope > .faixa'); if(faixa) telas[1].insertBefore(faixa, telas[1].firstChild);
  telas.forEach(function(t){
    if(t.classList.contains('capa')) return;
    var w = document.createElement('div'); w.className = 'tela-in';
    while(t.firstChild) w.appendChild(t.firstChild);
    t.appendChild(w);
  });
  if(rod){ var ult = telas[telas.length - 1]; (ult.querySelector('.tela-in') || ult).appendChild(rod); ult.classList.add('com-rodape'); }
  // barrinha com o nome de cada tela e as setas
  var nav = document.createElement('nav'); nav.className = 'tela-nav'; nav.setAttribute('aria-label', 'Partes da página');
  var seta = function(d){ return '<svg viewBox="0 0 24 24"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>'; };
  nav.innerHTML = '<button class="tn-seta" data-d="-1" aria-label="Tela anterior">' + seta(-1) + '</button><ol>' +
    telas.map(function(t, i){ return '<li><button data-i="' + i + '">' + t.getAttribute('data-tela') + '</button></li>'; }).join('') +
    '</ol><span class="tn-cont"></span><button class="tn-seta" data-d="1" aria-label="Próxima tela">' + seta(1) + '</button>';
  b.appendChild(nav);
  var bts = nav.querySelectorAll('ol button'), cont = nav.querySelector('.tn-cont'), atual = -1, trava = 0;
  function encaixa(t){
    var w = t.querySelector('.tela-in'); if(!w) return;
    w.style.zoom = 1;
    var livre = innerHeight - 92 - 96, alto = w.scrollHeight;
    w.style.zoom = alto > livre ? Math.max(.5, livre / alto) : 1;
  }
  function vai(i, sem){
    i = Math.max(0, Math.min(telas.length - 1, i)); if(i === atual) return;
    var de = atual; atual = i;
    telas.forEach(function(t, k){ t.classList.toggle('ativa', k === i); t.classList.toggle('antes', k < i); });
    telas[i].querySelectorAll('.surge, .fio').forEach(function(e){ e.classList.add('visto'); });
    encaixa(telas[i]);
    bts.forEach(function(x, k){ x.classList.toggle('on', k === i); x.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    cont.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(telas.length).padStart(2, '0');
    nav.querySelector('[data-d="-1"]').disabled = i === 0;
    nav.querySelector('[data-d="1"]').disabled = i === telas.length - 1;
    if(topo) topo.classList.toggle('rolou', !telas[i].classList.contains('capa'));
    if(!sem) history.replaceState(null, '', i ? '#tela-' + (i + 1) : location.pathname);
  }
  nav.addEventListener('click', function(e){
    var x = e.target.closest('button'); if(!x) return;
    if(x.hasAttribute('data-i')) vai(+x.getAttribute('data-i')); else vai(atual + (+x.getAttribute('data-d')));
  });
  addEventListener('keydown', function(e){
    if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if(['ArrowDown','ArrowRight','PageDown',' '].indexOf(e.key) > -1){ e.preventDefault(); vai(atual + 1); }
    if(['ArrowUp','ArrowLeft','PageUp'].indexOf(e.key) > -1){ e.preventDefault(); vai(atual - 1); }
    if(e.key === 'Home'){ e.preventDefault(); vai(0); } if(e.key === 'End'){ e.preventDefault(); vai(telas.length - 1); }
  });
  // a rodinha do mouse também troca de tela, uma por vez
  addEventListener('wheel', function(e){
    e.preventDefault(); var agora = Date.now();
    if(Math.abs(e.deltaY) < 12 || agora < trava) return;
    trava = agora + 900; vai(atual + (e.deltaY > 0 ? 1 : -1));
  }, {passive:false});
  addEventListener('resize', function(){ if(!grande()){ location.reload(); return; } encaixa(telas[atual]); });
  var h = location.hash, ini = 0, m = h.match(/^#tela-(\d+)$/);
  if(m) ini = +m[1] - 1; else if(h === '#conteudo') ini = 1;
  vai(ini, true);
  if(h === '#conteudo') history.replaceState(null, '', '#tela-2');
})();
