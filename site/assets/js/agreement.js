var L="en",en=document.getElementById("en"),ar=document.getElementById("ar"),lb=document.getElementById("lang"),bk=document.getElementById("back");
try{var s=localStorage.getItem("pl");if(s==="ar"||s==="en")L=s}catch(e){}
if(location.hash==="#ar")L="ar";
function show(l){L=l;en.hidden=l!=="en";ar.hidden=l!=="ar";lb.textContent=l==="ar"?"English":"العربية";lb.lang=l==="ar"?"en":"ar";bk.textContent=l==="ar"?"رجوع":"Back";document.documentElement.setAttribute("data-l",l);document.title=l==="ar"?"Petronglish: اتفاقية التسجيل":"Petronglish: Enrollment Agreement"}
lb.addEventListener("click",function(){var n=L==="ar"?"en":"ar";try{localStorage.setItem("pl",n)}catch(e){}show(n)});
window.addEventListener("hashchange",function(){if(location.hash==="#ar")show("ar")});
show(L);
