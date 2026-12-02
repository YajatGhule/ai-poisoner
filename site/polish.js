(function(){
  var els=[].slice.call(document.querySelectorAll('section .body>*,.poster,.intro .lead'));
  var show=function(e){e.classList.add('in')};
  if(!('IntersectionObserver' in window)){return}
  els.forEach(function(e){e.classList.add('rv')});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
  els.forEach(function(e){io.observe(e)});
  var links=[].slice.call(document.querySelectorAll('.top nav a[href^="#"]'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  function spy(){var y=scrollY+140,cur=-1;secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i===cur)})}
  addEventListener('scroll',spy,{passive:true});spy();
})();
