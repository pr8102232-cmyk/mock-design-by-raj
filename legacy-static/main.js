const fountain=document.querySelector('#fountain-video');
if(fountain&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){fountain.muted=true;fountain.play().catch(()=>{});observer.disconnect();}},{threshold:0.35});observer.observe(fountain);
}
