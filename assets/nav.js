(function(){
var t=document.querySelector('.menu-toggle'),n=document.getElementById('site-nav');
if(!t||!n)return;
function set(v){t.setAttribute('aria-expanded',v);n.classList.toggle('is-open',v)}
t.addEventListener('click',function(){set(t.getAttribute('aria-expanded')!=='true')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&t.getAttribute('aria-expanded')==='true'){set(false);t.focus()}});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
})();
