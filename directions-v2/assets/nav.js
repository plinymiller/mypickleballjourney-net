(function(){
 var desk=window.matchMedia('(min-width: 1024px) and (hover: hover)');
 var btns=[].slice.call(document.querySelectorAll('[data-dd]'));
 function panel(b){return document.getElementById(b.getAttribute('aria-controls'))}
 function shut(b){b.setAttribute('aria-expanded','false');panel(b).hidden=true;b._hov=false}
 function open(b){btns.forEach(function(o){if(o!==b)shut(o)});b.setAttribute('aria-expanded','true');panel(b).hidden=false}
 btns.forEach(function(b){
  var li=b.closest('li');
  b.addEventListener('click',function(){
   var isOpen=b.getAttribute('aria-expanded')==='true';
   if(isOpen&&b._hov){b._hov=false;return}
   isOpen?shut(b):open(b)});
  li.addEventListener('mouseenter',function(){if(desk.matches){open(b);b._hov=true}});
  li.addEventListener('mouseleave',function(){if(desk.matches)shut(b)});
  li.addEventListener('focusout',function(e){if(desk.matches&&!li.contains(e.relatedTarget))shut(b)});
  b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();open(b);var a=panel(b).querySelector('a');a&&a.focus()}});
 });
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=btns.filter(function(b){return b.getAttribute('aria-expanded')==='true'})[0];if(o){shut(o);o.focus()}}});
 document.addEventListener('click',function(e){if(!e.target.closest('.site-nav'))btns.forEach(shut)});
 var t=document.querySelector('[data-menu-toggle]');
 if(t){t.addEventListener('click',function(){var on=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',String(on));document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-open',on);if(!on)btns.forEach(shut)})}
 [].slice.call(document.querySelectorAll('[data-carousel]')).forEach(function(c){
  var s=[].slice.call(c.querySelectorAll('.slide')),i=0,n=c.querySelector('[data-count]');
  function go(d){s[i].classList.remove('is-on');i=(i+d+s.length)%s.length;s[i].classList.add('is-on');n.textContent=(i+1)+' of '+s.length}
  c.querySelector('[data-prev]').addEventListener('click',function(){go(-1)});
  c.querySelector('[data-next]').addEventListener('click',function(){go(1)});
 });
})();
