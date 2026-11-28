(function(){
var d=document,r=d.documentElement;
var t=d.getElementById('theme'),m=d.getElementById('menu'),n=d.getElementById('nav');
function icon(){if(t)t.setAttribute('aria-pressed',r.getAttribute('data-theme')==='dark'?'true':'false');}
icon();
if(t)t.addEventListener('click',function(){var v=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',v);try{localStorage.setItem('theme',v)}catch(e){}icon();});
if(m)m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);});
})();
(function(){
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('.copy-btn');if(!b)return;
var p=b.closest('.prompt'),c=p&&p.querySelector('pre');if(!c)return;
var t=c.innerText||c.textContent;
function ok(){var o=b.textContent;b.textContent='Copié ✓';setTimeout(function(){b.textContent=o},1800)}
function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){}document.body.removeChild(a)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else{fb()}
});
})();
