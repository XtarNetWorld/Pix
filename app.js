document.addEventListener('DOMContentLoaded',function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('main-nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});}
var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear();}
// Pre-fill product on contact page from ?product= links
var p=new URLSearchParams(location.search).get('product');
if(p){var f=document.querySelector('input[name="product"]');if(f&&!f.value){f.value=p;}}
});
