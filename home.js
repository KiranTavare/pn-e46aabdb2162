try{sessionStorage.setItem("mkHome","1")}catch(e){}
var S=document.getElementById("status"),T=S.textContent;
function hear(){S.textContent="";setTimeout(function(){S.textContent=T},30)}
document.getElementById("ph").focus();
document.addEventListener("keydown",function(e){if(!(e.altKey&&e.shiftKey))return;
 var m={Digit1:"playing.html",Digit2:"practice.html",Slash:"keys.html"}[e.code];
 if(m){e.preventDefault();location.href=m}
 else if(e.code==="Backspace"){e.preventDefault();hear()}},true);
setTimeout(hear,300);
