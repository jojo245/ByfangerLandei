const popup=document.querySelector('dialog');
document.querySelectorAll('.flyers button').forEach(button=>button.onclick=()=>{
 const poster=button.querySelector('img');
 popup.querySelector('img').replaceWith(poster.cloneNode());
 popup.showModal();
 popup.scrollTop=0;
});
popup.onclick=e=>{if(e.target===popup)popup.close()};

const rail=document.querySelector('.rail');
document.querySelectorAll('#galerie button').forEach((btn,i)=>btn.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.firstElementChild.offsetWidth+16),behavior:'smooth'}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)e.target.pause()}));
document.querySelectorAll('video').forEach(v=>observer.observe(v));
