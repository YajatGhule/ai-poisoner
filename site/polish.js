(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement;
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

  /* ---- scroll progress bar + back to top ---- */
  var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  var up=document.createElement('button');up.type='button';up.className='totop';up.setAttribute('aria-label','Back to top');up.innerHTML='&#8593;';
  up.onclick=function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})};document.body.appendChild(up);

  /* ---- reveal with stagger ---- */
  var sel=['section .body>*:not(.three):not(.fails):not(.steps):not(.docs):not(.replay)','.three>div','.fails>div','.steps>li','.docs>.doc','.replay','.poster .cap','.intro .lead>*','.intro>div:last-child'];
  var els=[].slice.call(document.querySelectorAll(sel.join(',')));
  var io=null;
  if('IntersectionObserver' in window && !reduce){
    els.forEach(function(e){
      e.classList.add('rv');
      var sibs=e.parentNode?[].slice.call(e.parentNode.children).filter(function(c){return c.classList.contains('rv')}):[];
      e.style.transitionDelay=Math.min(sibs.indexOf(e),5)*90+'ms';
    });
    io=new IntersectionObserver(function(es){es.forEach(function(x){
      if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);
        if(x.target.querySelector&&x.target.querySelector('.bar'))grow(x.target);}
    })},{threshold:.08,rootMargin:'0px 0px -5% 0px'});
    els.forEach(function(e){io.observe(e)});
  }

  /* ---- table: bars grow, numbers count up ---- */
  var bars=[].slice.call(document.querySelectorAll('.bar i'));
  var nums=[].slice.call(document.querySelectorAll('.bar span'));
  if(!reduce){
    bars.forEach(function(i){i.dataset.w=i.style.width;i.style.width='0';i.style.transition='width 1.1s cubic-bezier(.2,.7,.2,1)'});
    nums.forEach(function(s){s.dataset.t=s.textContent;s.textContent='0.0x'});
  }
  var grown=false;
  function grow(){
    if(grown)return;grown=true;
    bars.forEach(function(i,k){setTimeout(function(){i.style.width=i.dataset.w},k*120)});
    nums.forEach(function(s,k){
      var end=parseFloat(s.dataset.t),t0=null,delay=k*120;
      function step(ts){if(t0===null)t0=ts+delay;var p=clamp((ts-t0)/1100,0,1),e=1-Math.pow(1-p,3);
        s.textContent=(end*e).toFixed(1)+'x';if(p<1)requestAnimationFrame(step);else s.textContent=s.dataset.t}
      requestAnimationFrame(step);
    });
  }
  var tbl=document.querySelector('.tw');
  if(tbl&&reduce){}else if(tbl&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es,o){if(es[0].isIntersecting){grow();o.disconnect()}},{threshold:.35}).observe(tbl);
  }

  /* ---- scroll-linked: progress, glow drift, poster tilt, nav spy ---- */
  var links=[].slice.call(document.querySelectorAll('.top nav a[href^="#"]'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  var poster=document.querySelector('.poster a');
  var top=document.querySelector('.top');
  var ticking=false;
  function frame(){
    ticking=false;
    var y=scrollY,h=root.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?clamp(y/h,0,1):0)+')';
    up.classList.toggle('show',y>900);
    top.classList.toggle('stuck',y>8);
    if(!reduce){
      root.style.setProperty('--sy',y+'px');
      if(poster){
        var r=poster.getBoundingClientRect(),p=clamp((innerHeight-r.top)/(innerHeight*.85),0,1);
        poster.style.transform='perspective(1500px) rotateX('+((1-p)*7).toFixed(2)+'deg) scale('+(.94+.06*p).toFixed(3)+')';
      }
    }
    var cur=-1,yy=y+160;secs.forEach(function(s,i){if(s&&s.offsetTop<=yy)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur)});
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
})();

(function(){
  if(matchMedia('(pointer: coarse)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var g=document.createElement('div');g.className='cursor';g.setAttribute('aria-hidden','true');document.body.appendChild(g);
  var tx=innerWidth/2,ty=innerHeight/3,x=tx,y=ty,run=false;
  function loop(){x+=(tx-x)*.16;y+=(ty-y)*.16;g.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
    if(Math.abs(tx-x)>.3||Math.abs(ty-y)>.3)requestAnimationFrame(loop);else run=false}
  addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;g.classList.add('on');if(!run){run=true;requestAnimationFrame(loop)}},{passive:true});
  document.addEventListener('pointerleave',function(){g.classList.remove('on')});
})();

(function(){
  /* labels for the table cards on phones */
  var t=document.getElementById('tbl');if(!t)return;
  var h=[].map.call(t.rows[0].cells,function(c){return c.textContent.trim()});
  [].slice.call(t.rows,1).forEach(function(r){[].forEach.call(r.cells,function(c,i){if(i>0)c.setAttribute('data-l',h[i])})});
})();
