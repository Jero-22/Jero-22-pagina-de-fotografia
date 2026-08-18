document.addEventListener("DOMContentLoaded",()=>{
 const pre=document.getElementById("preloader"); if(pre) window.addEventListener("load",()=>setTimeout(()=>pre.classList.add("hide"),500));
 const header=document.getElementById("header"); const toggle=document.getElementById("menuToggle"); const menu=document.getElementById("mobileMenu"); const close=document.getElementById("menuClose");
 const setMenu=(open)=>{menu?.classList.toggle("open",open);document.body.classList.toggle("menu-open",open);toggle?.setAttribute("aria-expanded",String(open));};
 toggle?.addEventListener("click",()=>setMenu(!menu.classList.contains("open"))); close?.addEventListener("click",()=>setMenu(false));
 document.querySelectorAll(".mobile-nav a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
 const scroll=()=>header?.classList.toggle("scrolled",scrollY>50); addEventListener("scroll",scroll,{passive:true});scroll();
});