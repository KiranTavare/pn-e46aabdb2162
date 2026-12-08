try{sessionStorage.setItem("mkHome","1")}catch(e){}
var S=document.getElementById("status"),T=S.textContent;
function say(t){S.textContent="";setTimeout(function(){S.textContent=t},30)}
function hear(){say(T)}
function toKeys(){try{sessionStorage.setItem("mkPrev","index.html")}catch(e){}location.href="keys.html"}
document.getElementById("ph").focus();
var l3=document.getElementById("l3");if(l3)l3.addEventListener("click",function(){try{sessionStorage.setItem("mkPrev","index.html")}catch(e){}});
document.addEventListener("keydown",function(e){
 if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.code==="F1"){e.preventDefault();toKeys();return}
 if(!(e.altKey&&e.shiftKey))return;
 var m={Digit1:"playing.html",Digit2:"practice.html"}[e.code];
 if(m){e.preventDefault();location.href=m}
 else if(e.code==="Slash"){e.preventDefault();toKeys()}
 else if(e.code==="Backspace"){e.preventDefault();hear()}
 else if(e.code==="Backquote"){e.preventDefault();say("This is Home. There is nothing to go back to. "+T)}},true);
setTimeout(hear,300);
