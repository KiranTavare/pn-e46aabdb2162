try{sessionStorage.setItem("mkHome","1")}catch(e){}
document.getElementById("ph").focus();
document.addEventListener("keydown",function(e){if(!(e.altKey&&e.shiftKey))return;
 var m={Digit1:"playing.html",Digit2:"practice.html",Slash:"keys.html"}[e.code];
 if(m){e.preventDefault();location.href=m}
 else if(e.code==="Backspace"){e.preventDefault();hear()}},true);
var ctx=null,played=false,bufs={};
function load(ids){return Promise.all([fetch("clips.json").then(function(r){return r.json()}),fetch("clips.pack").then(function(r){return r.arrayBuffer()})]).then(function(a){
 var idx=a[0],pk=a[1];return Promise.all(ids.map(function(id){var o=idx[id];if(!o)return null;return ctx.decodeAudioData(pk.slice(o[0],o[0]+o[1])).then(function(b){return b}).catch(function(){return null})}))})}
function hear(){try{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
 load(["mode.home","a.homehint"]).then(function(bs){var t=ctx.currentTime+0.05;bs.forEach(function(b){if(!b)return;var s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.start(t);t+=b.duration+0.15})})}catch(e){}}
hear();
["keydown","pointerdown","touchstart"].forEach(function(n){document.addEventListener(n,function f(){document.removeEventListener(n,f,true);if(ctx&&ctx.state!=="running"&&!played){played=true;hear()}},true)});
