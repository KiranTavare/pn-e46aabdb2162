(function(){
'use strict';
const GM=["Acoustic Grand Piano","Bright Acoustic Piano","Electric Grand Piano","Honky-tonk Piano","Electric Piano 1","Electric Piano 2","Harpsichord","Clavinet",
"Celesta","Glockenspiel","Music Box","Vibraphone","Marimba","Xylophone","Tubular Bells","Dulcimer",
"Drawbar Organ","Percussive Organ","Rock Organ","Church Organ","Reed Organ","Accordion","Harmonica","Tango Accordion",
"Acoustic Guitar Nylon","Acoustic Guitar Steel","Electric Guitar Jazz","Electric Guitar Clean","Electric Guitar Muted","Overdriven Guitar","Distortion Guitar","Guitar Harmonics",
"Acoustic Bass","Electric Bass Finger","Electric Bass Pick","Fretless Bass","Slap Bass 1","Slap Bass 2","Synth Bass 1","Synth Bass 2",
"Violin","Viola","Cello","Contrabass","Tremolo Strings","Pizzicato Strings","Orchestral Harp","Timpani",
"String Ensemble 1","String Ensemble 2","Synth Strings 1","Synth Strings 2","Choir Aahs","Voice Oohs","Synth Voice","Orchestra Hit",
"Trumpet","Trombone","Tuba","Muted Trumpet","French Horn","Brass Section","Synth Brass 1","Synth Brass 2",
"Soprano Sax","Alto Sax","Tenor Sax","Baritone Sax","Oboe","English Horn","Bassoon","Clarinet",
"Piccolo","Flute","Recorder","Pan Flute","Blown Bottle","Shakuhachi","Whistle","Ocarina",
"Lead Square","Lead Sawtooth","Lead Calliope","Lead Chiff","Lead Charang","Lead Voice","Lead Fifths","Lead Bass and Lead",
"Pad New Age","Pad Warm","Pad Polysynth","Pad Choir","Pad Bowed","Pad Metallic","Pad Halo","Pad Sweep",
"FX Rain","FX Soundtrack","FX Crystal","FX Atmosphere","FX Brightness","FX Goblins","FX Echoes","FX Sci-fi",
"Sitar","Banjo","Shamisen","Koto","Kalimba","Bagpipe","Fiddle","Shanai",
"Tinkle Bell","Agogo","Steel Drums","Woodblock","Taiko Drum","Melodic Tom","Synth Drum","Reverse Cymbal",
"Guitar Fret Noise","Breath Noise","Seashore","Bird Tweet","Telephone Ring","Helicopter","Applause","Gunshot"];
const BANKS=["Pianos","Chromatic Percussion","Organs and Accordions","Guitars","Basses","Strings","Ensembles and Voices","Brass","Reeds","Flutes and Pipes","Synth Leads","Synth Pads","Synth Effects","Indian and World Instruments","Percussive Instruments","Sound Effects","Real Bansuri, recorded flute","Real Tabla, playable strokes","Real Sitar, recorded","Real Harmonium, recorded"];
const NBANKS=BANKS.length;
const KITS=[[0,"Standard kit"],[8,"Room kit"],[16,"Power kit"],[24,"Electronic kit"],[25,"TR-808 kit"],[32,"Jazz kit"],[40,"Brush kit"],[48,"Orchestra kit"]];
const DRUMS={35:"Bass Drum 2",36:"Bass Drum 1",37:"Side Stick",38:"Snare",39:"Hand Clap",40:"Electric Snare",41:"Low Floor Tom",42:"Closed Hi-hat",43:"High Floor Tom",44:"Pedal Hi-hat",45:"Low Tom",46:"Open Hi-hat",47:"Low-Mid Tom",48:"Hi-Mid Tom",49:"Crash Cymbal 1",50:"High Tom",51:"Ride Cymbal 1",52:"Chinese Cymbal",53:"Ride Bell",54:"Tambourine",55:"Splash Cymbal",56:"Cowbell",57:"Crash Cymbal 2",58:"Vibraslap",59:"Ride Cymbal 2",60:"Hi Bongo",61:"Low Bongo",62:"Mute Hi Conga",63:"Open Hi Conga",64:"Low Conga",65:"High Timbale",66:"Low Timbale",67:"High Agogo",68:"Low Agogo",69:"Cabasa",70:"Maracas",71:"Short Whistle",72:"Long Whistle",73:"Short Guiro",74:"Long Guiro",75:"Claves",76:"Hi Wood Block",77:"Low Wood Block",78:"Mute Cuica",79:"Open Cuica",80:"Mute Triangle",81:"Open Triangle"};
// computer key -> semitone offset from base note
const LOWER=["KeyZ","KeyS","KeyX","KeyD","KeyC","KeyV","KeyG","KeyB","KeyH","KeyN","KeyJ","KeyM","Comma","KeyL","Period","Semicolon","Slash"];
const UPPER=["KeyQ","Digit2","KeyW","Digit3","KeyE","KeyR","Digit5","KeyT","Digit6","KeyY","Digit7","KeyU","KeyI","Digit9","KeyO","Digit0","KeyP","BracketLeft","Equal","BracketRight"];
const KEYIDX={};LOWER.forEach((c,i)=>KEYIDX[c]=i);UPPER.forEach((c,i)=>KEYIDX[c]=12+i);
const KEYNAME=c=>c.replace("Key","").replace("Digit","").replace("Comma",",").replace("Period",".").replace("Semicolon",";").replace("Slash","/").replace("BracketLeft","[").replace("BracketRight","]").replace("Equal","=");
const NN=["C","C sharp","D","D sharp","E","F","F sharp","G","G sharp","A","A sharp","B"];
// taal
const SMP={X:[['ghe1',1],['na',1]],H:[['ghe1',.9],['tun1',.8]],T:[['tun2',.9]],N:[['na',1]],E:[['te1',1]],G:[['ghe4',1]],K:[['ke1',1]]};
const STR={X:[[36,110],[64,100]],H:[[63,90]],T:[[63,60]],N:[[62,80]],G:[[64,70]],K:[[61,70]],B:[[36,110]],S:[[38,100]],h:[[42,70]],C:[[39,90]]};
const TAALS=[
 {n:"Keherwa",b:8,sub:1,p:"X G N E N K H N"},
 {n:"Dadra",b:6,sub:1,p:"X H N X T N"},
 {n:"Bhajani, basic",b:8,sub:1,p:"X . H X . H N T"},
 {n:"Teentaal",b:16,sub:1,p:"X H H X X H H X X T T N N H H X"},
 {n:"Rupak",b:7,sub:1,p:"T T N H N H N"},
 {n:"Jhaptaal",b:10,sub:1,p:"H N H H N E N H H N"},
 {n:"Ektaal, basic",b:12,sub:1,p:"H H X G N K E N X G H N"},
 {n:"Deepchandi",b:14,sub:1,p:"X H . X X E . T E . X X H ."},
 {n:"Khemta",b:6,sub:1,p:"X X E T E X"},
 {n:"Ada Chautal",b:14,sub:2,p:"H . E E H . N . T . N . K . E . E E H . N . H . H . N ."},
 {n:"Rock four four (GM drums)",b:4,sub:2,p:"Bh h Sh h Bh h Sh h"},
 {n:"Waltz three four (GM drums)",b:3,sub:1,p:"Bh h h"},
 {n:"Teentaal, real tabla recording",b:16,sub:1,loop:"loops/teentaal.mp3"},
 {n:"Kherwa, real tabla recording",b:8,sub:1,loop:"loops/kherwa.mp3"}
];
const $=id=>document.getElementById(id);
const st={bank:0,inst:0,oct:0,trans:0,perc:false,kit:0,vol:100,voice:true,bpm:120,taal:0,playing:false,speech:false,sustain:false,ready:false,help:false,mode:0,raga:0,alankar:0,alanPlay:false,patMode:0,ex:0,trainer:false,droneSa:0,droneAcc:7,lesson:0,series:0,wantLesson:false};
const sayF=t=>say(t,1);
const pv={mic:100,tanp:60,harm:80,tab:80,tanpOn:true,harmOn:true,tabOn:true,reps:0};
let ctx,synth,speechOk=('speechSynthesis' in window);
function say(t,fast){const s=fast?$('alert'):$('status');s.textContent='';setTimeout(()=>{s.textContent=t},30);
 try{if(st.voice&&ctx&&typeof vmap==='function'){const ids=vmap(String(t));if(ids&&ids.length)vseq(ids);else stopVoice()}}catch(e){}
 if(st.speech&&speechOk){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t));}}
const CNT=b=>b>=16?1:8;
function prog(){return st.bank*8+st.inst}
function instName(){return st.bank>=16?BANKS[st.bank]:GM[prog()]}
function describe(){const base=st.perc?("Percussion mode, "+KITS[st.kit][1]):("Bank "+(st.bank+1)+", "+BANKS[st.bank]+". Instrument "+(st.inst+1)+" of "+CNT(st.bank)+", "+instName());
 if(st.mode===1)return "Practice mode. Raga "+RAGAS[st.raga].n+(st.patMode===1?". Alankar playing":st.patMode===2?". Aroh avaroh loop on":st.patMode===3?". Swar sadhana on":st.patMode===4?". Call and response on":"")+". "+base;
 if(st.mode===4)return "Keys table";
 if(st.mode===2)return "Learning mode. "+lessonLabel()+". "+base;
 return base}
function showNow(){if(st.loaded)saveSettings();$('now').textContent=describe()+". Octave "+(st.oct>=0?"+":"")+st.oct+", transpose "+st.trans+", volume "+st.vol+". Taal "+TAALS[st.taal].n+" at "+st.bpm+" beats per minute, "+(st.playing?"playing":"stopped")+"."}
function apply(){if(!st.ready)return;synth.controllerChange(0,0,st.bank===16?100:0);synth.programChange(0,st.bank===16?0:prog());synth.controllerChange(0,7,st.vol);
 synth.controllerChange(9,7,st.vol);synth.programChange(9,KITS[st.kit][0]);if(st.bank>=17&&!st.perc)loadCustom(st.bank);showNow()}
function allOff(){if(!st.ready)return;synth.stopAll();held.clear();customAllOff();cvoices.clear();synth.controllerChange(0,64,0);synth.controllerChange(9,64,0);}
const held=new Map();
// v1.2: master output, recording, playable tabla, sitar and harmonium samplers
let master=null,voiceOut=null,tapNode=null;
const rec={on:false,chunks:[],frames:0};
function recDur(){return Math.round(rec.frames/(ctx?ctx.sampleRate:44100))}
function resetTake(){rec.chunks=[];rec.frames=0;rec.saved=false}
function collectTake(){const L=rec.frames,FL=new Float32Array(L),FR=new Float32Array(L);let o=0;
 for(const [a,b] of rec.chunks){if(o>=L)break;FL.set(a.subarray(0,Math.min(a.length,L-o)),o);FR.set(b.subarray(0,Math.min(b.length,L-o)),o);o+=a.length}
 return [FL.subarray(0,Math.min(L,o)),FR.subarray(0,Math.min(L,o))]}
function toI16(f){const o=new Int16Array(f.length);for(let i=0;i<f.length;i++){const v=Math.max(-1,Math.min(1,f[i]));o[i]=v<0?v*32768:v*32767}return o}
function wavBlob(L,R){const sr=ctx.sampleRate,n=L.length,iL=toI16(L),iR=toI16(R),buf=new ArrayBuffer(44+n*4),v=new DataView(buf);
 const ws=(o,s2)=>{for(let i=0;i<s2.length;i++)v.setUint8(o+i,s2.charCodeAt(i))};
 ws(0,"RIFF");v.setUint32(4,36+n*4,true);ws(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);ws(36,"data");v.setUint32(40,n*4,true);
 let p2=44;for(let i=0;i<n;i++){v.setInt16(p2,iL[i],true);v.setInt16(p2+2,iR[i],true);p2+=4}
 return new Blob([buf],{type:"audio/wav"})}
async function mp3Blob(L,R){if(typeof lamejs==="undefined")throw new Error("MP3 encoder not loaded");
 const enc=new lamejs.Mp3Encoder(2,ctx.sampleRate,160),iL=toI16(L),iR=toI16(R),parts=[];
 for(let i=0;i<L.length;i+=1152*200){const e=Math.min(L.length,i+1152*200);
  for(let j=i;j<e;j+=1152){const d=enc.encodeBuffer(iL.subarray(j,Math.min(j+1152,e)),iR.subarray(j,Math.min(j+1152,e)));if(d.length)parts.push(new Int8Array(d))}
  await new Promise(r=>setTimeout(r,0))}
 const f=enc.flush();if(f.length)parts.push(new Int8Array(f));return new Blob(parts,{type:"audio/mpeg"})}
function b64(blob){return new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result.split(",")[1]);fr.readAsDataURL(blob)})}
async function saveTake(kind,name){if(rec.frames<2000){say("Nothing to save. Alt Shift R records first.");return}
 say("Preparing "+(kind==="mp3"?"MP3":"WAV")+" file. Please wait.");
 try{const [L,R]=collectTake();const blob=kind==="mp3"?await mp3Blob(L,R):wavBlob(L,R);rec.saved=true;
  const d=new Date(),pd=n=>String(n).padStart(2,"0");
  const fname=name?(String(name).replace(/[^\w .-]+/g,"").trim()||"recording")+"."+(kind==="mp3"?"mp3":"wav"):"recording-"+d.getFullYear()+pd(d.getMonth()+1)+pd(d.getDate())+"-"+pd(d.getHours())+pd(d.getMinutes())+pd(d.getSeconds())+"."+(kind==="mp3"?"mp3":"wav");
  if(window.DLSave){const s2=await b64(blob);window.DLSave.begin(fname,Math.round(blob.size/1024)+" KB");
   for(let i=0;i<s2.length;i+=262144)window.DLSave.chunk(s2.slice(i,i+262144));window.DLSave.finish()}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
   say("Saving "+fname+" ("+Math.round(blob.size/1024)+" KB). On Windows it is stored in the Downloads folder, in Musical Keyboard. In a browser it is downloaded or the browser asks where to save.")}
 }catch(err){say("Save failed: "+err.message)}}
let playSrc=null,playT0=0,lesT0=0;
function togglePlay(){if(playSrc){playSrc.onended=null;try{playSrc.stop()}catch(e){}playSrc=null;say("Playback stopped");return}
 if(rec.frames<2000){say("Nothing to play. Alt Shift R records first.");return}
 const [L,R]=collectTake();const b=ctx.createBuffer(2,Math.max(1,L.length),ctx.sampleRate);b.getChannelData(0).set(L);b.getChannelData(1).set(R);
 playSrc=ctx.createBufferSource();playSrc.buffer=b;playSrc.connect(master);playSrc.onended=()=>{playSrc=null;say("Playback finished")};
 playT0=ctx.currentTime;playSrc.start();say("Playing the recording, "+recDur()+" seconds. Alt Shift P stops.")}
const TABLAK=[["Dha",["ghe1","na"]],["Ke",["ke1"]],["Na",["na"]],["Te",["te1"]],["Ge",["ghe1"]],["Dhin",["ghe1","tun1"]],["Tun",["tun1"]],["Te ne",["te_ne"]],["Ge soft",["ghe2"]],["Dha soft",["ghe2","na"]],["Dhec",["dhec"]],["Te soft",["te2"]],["Ge hard",["ghe3"]],["Tas",["tas1"]],["Ge",["ghe4"]],["Te m",["te_m"]],["Na open",["na_o"]],["Dha hard",["ghe3","na"]],["Ke sharp",["ke2"]],["Na sharp",["na_s"]],["Ke",["ke3"]],["Dha",["ghe4","tun2"]],["Tun high",["tun2"]],["Tas",["tas2"]],["Dhin hard",["ghe3","tun2"]],["Ge",["ghe5"]],["Dha",["ghe5","na"]],["Tas",["tas3"]],["Dhin",["ghe5","tun1"]],["Re",["re"]],["Ge",["ghe6"]],["Dha",["ghe6","na"]],["Ge",["ghe7"]],["Dha",["ghe7","tun3"]],["Tun open",["tun3"]],["Dha open",["ghe8","na_o"]],["Ge open",["ghe8"]]];
const SITN=[36,38,40,41,43,45,47,48,50,52,53,55,57,59,60,62,64,65,67,69,71,72,74,76,77,79];
const SAMPB={17:{dir:"tabla/",ext:".wav"},18:{dir:"sitar/",ext:".ogg",gain:1.15,rel:0.35},19:{dir:"harm/",ext:".mp3",gain:0.8,rel:0.25,loop:[2.5,4.2]}};
const HROOTS=[[41,"h_F2"],[43,"h_G2"],[44,"h_Gs2"],[48,"h_C3"],[51,"h_Ds3"],[53,"h_F3"],[55,"h_G3"],[56,"h_Gs3"],[63,"h_Ds4"],[65,"h_F4"],[67,"h_G4"],[68,"h_Gs4"]];
function sampRoot(b,n){const R=b===19?HROOTS:SITN.map((m,i)=>[m,"s"+String(i+1).padStart(2,"0")]);let best=R[0];
 for(const r of R)if(Math.abs(r[0]-n)<Math.abs(best[0]-n))best=r;return best}
async function loadCustom(b){const S=SAMPB[b];if(!S||S.buffers||S.loading)return;S.loading=true;
 try{if(b===17){await loadTabla();S.buffers={}}
  else{const names=b===18?SITN.map((m,i)=>"s"+String(i+1).padStart(2,"0")):HROOTS.map(r=>r[1]);S.buffers={};
   for(const nm of names){try{const r=await fetch(S.dir+nm+S.ext);S.buffers[nm]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){console.log("sample load error",nm,e.message)}}}
  if(st.bank===b)say(BANKS[b]+" ready.")}finally{S.loading=false}}
function customOn(b,n){const S=SAMPB[b];
 if(b===17){if(!S.buffers){loadCustom(b);say(BANKS[b]+" loading. Try again in a moment.");return null}
  const e=TABLAK[KEYIDX[arguments[2]!==undefined?arguments[2]:0]||0];return null}
 if(!S.buffers){loadCustom(b);say(BANKS[b]+" loading. Try again in a moment.");return null}
 if(b===19){const [rt,f]=sampRoot(b,n),buf=S.buffers[f];if(!buf)return null;
  const src=ctx.createBufferSource();src.buffer=buf;src.playbackRate.value=Math.pow(2,(n-rt)/12);src.loop=true;src.loopStart=S.loop[0];src.loopEnd=Math.min(S.loop[1],buf.duration-0.15);
  const g=ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(S.gain*(st.mode===1?(pv.harmOn?pv.harm/80:0):1),ctx.currentTime,0.03);src.connect(g);g.connect(master);src.start();return{g,src,one:false}}
 const [rt,f2]=sampRoot(b,n),buf2=S.buffers[f2];if(!buf2)return null;
 const src2=ctx.createBufferSource();src2.buffer=buf2;src2.playbackRate.value=Math.pow(2,(n-rt)/12);
 const g2=ctx.createGain();g2.gain.value=S.gain;src2.connect(g2);g2.connect(master);src2.start();return{g:g2,src:src2,one:true}}
function customOff(v){const t=ctx.currentTime;v.g.gain.setTargetAtTime(0,t,0.07);try{v.src.stop(t+0.5)}catch(e){}}
const cvoices=new Map();
function customAllOff(){for(const [n,v] of cvoices)customOff(v);cvoices.clear()}
// v1.4: modes, ragas, alankars, tanpura drone, lesson series (25 series, 108 lessons)
const MODES=["Live","Practice","Learning"];
const RAGAS=[
 {n:"No raga, all notes",sar:"all twelve notes",notes:null},
 {n:"Yaman",sar:"sa re ga ma sharp, pa dha ni",notes:[0,2,4,6,7,9,11]},
 {n:"Bhupali",sar:"sa re ga pa dha",notes:[0,2,4,7,9]},
 {n:"Kafi",sar:"sa re ga komal, ma pa dha ni komal",notes:[0,2,3,5,7,9,10]},
 {n:"Bhairavi",sar:"sa re komal, ga komal, ma pa dha komal, ni komal",notes:[0,1,3,5,7,8,10]},
 {n:"Khamaj",sar:"sa re ga ma pa dha ni komal",notes:[0,2,4,5,7,9,10]},
 {n:"Bhairav",sar:"sa re komal, ga ma pa dha komal, ni",notes:[0,1,4,5,7,8,11]},
 {n:"Asavari",sar:"sa re ga komal, ma pa dha komal, ni komal",notes:[0,2,3,5,7,8,10]},
 {n:"Durga",sar:"sa re ma pa dha",notes:[0,2,5,7,9]},
 {n:"Malkauns",sar:"sa ga komal, ma dha komal, ni komal",notes:[0,3,5,8,10]},
 {n:"Todi",sar:"sa re komal, ga komal, ma sharp, dha komal, ni",notes:[0,1,3,6,7,8,11]},
 {n:"Bageshri",sar:"sa re ga komal, ma pa dha komal, ni komal",notes:[0,2,3,5,7,8,10]},
 {n:"Des",sar:"sa re ga pa dha, ni both",notes:[0,2,4,7,9,10,11]},
 {n:"Puriya Dhanashree",sar:"sa re komal, ga ma sharp, pa dha komal, ni",notes:[0,1,4,6,7,8,11]},
 {n:"Bihag",sar:"sa re ga, ma both, pa dha ni",notes:[0,2,4,5,6,7,9,11]},
 {n:"Kedar",sar:"sa re ga, ma sharp, pa dha, ni both",notes:[0,2,4,6,7,9,10,11]},
 {n:"Hamsadhwani",sar:"sa re ga pa ni",notes:[0,2,4,7,11]},
 {n:"Kirwani",sar:"sa re ga ma pa dha komal, ni",notes:[0,2,4,5,7,8,11]},
 {n:"Charukeshi",sar:"sa re ga ma pa dha komal, ni komal",notes:[0,2,4,5,7,8,10]},
 {n:"Jog",sar:"sa ga both, ma pa ni komal",notes:[0,3,4,5,7,10]},
 {n:"Brindavani Sarang",sar:"sa re ma pa, ni both",notes:[0,2,5,7,10,11]}];
const ALANKARS=[
 {n:"Alankar 1, full climb and descent",seq:[0,1,2,3,4,5,6,7,7,6,5,4,3,2,1,0]},
 {n:"Alankar 2, pairs climbing",seq:[0,1,1,2,2,3,3,4,4,5,5,6,6,7]},
 {n:"Alankar 3, groups of three",seq:[0,1,2,1,2,3,2,3,4,3,4,5,4,5,6,5,6,7]},
 {n:"Alankar 4, skip notes",seq:[0,2,1,3,2,4,3,5,4,6,5,7]},
 {n:"Alankar 5, doubled notes",seq:[0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7]},
 {n:"Alankar 6, swing",seq:[0,2,1,3,2,4,3,5,4,6,5,7,7,5,6,4,5,3,4,2,3,1,2,0]},
 {n:"Alankar 7, three note turns",seq:[0,1,0,1,2,1,2,3,2,3,4,3,4,5,4,5,6,5,6,7,6]},
 {n:"Alankar 8, descent practice",seq:[7,6,5,4,3,2,1,0,0,1,2,3,4,5,6,7]},
 {n:"Palta 1, up in fours",seq:[0,1,2,3,1,2,3,4,2,3,4,5,3,4,5,6,4,5,6,7]},
 {n:"Palta 2, down in fours",seq:[7,6,5,4,6,5,4,3,5,4,3,2,4,3,2,1,3,2,1,0]},
 {n:"Palta 3, turn back pairs",seq:[0,1,2,0,1,2,3,1,2,3,4,2,3,4,5,3,4,5,6,4,5,6,7,5,6,7,7]},
 {n:"Palta 4, wide jumps",seq:[0,3,1,4,2,5,3,6,4,7,7,4,6,3,5,2,4,1,3,0]},
 {n:"Palta 5, top to bottom and back",seq:[0,7,1,6,2,5,3,4,4,3,5,2,6,1,7,0]},
 {n:"Palta 6, knot of three",seq:[0,1,2,2,1,0,1,2,3,3,2,1,2,3,4,4,3,2,3,4,5,5,4,3,4,5,6,6,5,4,5,6,7,7,6,5]},
 {n:"Palta 7, sa home",seq:[1,0,2,0,3,0,4,0,5,0,6,0,7,0,7,7,0,6,0,5,0,4,0,3,0,2,0,1,0]},
 {n:"Palta 8, zigzag descent",seq:[7,5,6,4,5,3,4,2,3,1,2,0,0,2,1,3,2,4,3,5,4,6,5,7]}];
const SERIES=[["App basics",[["l01","Welcome and the three modes"],["l02","The keys and the notes"],["l03","Choosing banks and instruments"],["l04","Playing the tabla"],["l05","Taals and tempo"],["l06","Recording your music"],["l07","Practice mode, ragas"],["l08","Practice mode, alankar and tanpura"],["l09","The piano family"],["l10","The bansuri"],["l11","The sitar"],["l12","The harmonium"]]],
["Piano",[["p1","Meet the piano"],["p2","Sargam on piano"],["p3","Two octaves"],["p4","Your first song, Raghupati Raghava Raja Ram"],["p5","Playing in time"],["p6","The sustain pedal"],["p7","Two notes together"],["p8","Make your own tune"]]],
["Harmonium",[["h1","Meet the harmonium"],["h2","Finding your sa"],["h3","Sargam on harmonium"],["h4","Accompanying a bhajan"],["h5","Alankar practice on harmonium"],["h6","Starting and ending a song"]]],
["Bansuri",[["f1","Meet the bansuri"],["f2","One long breath"],["f3","The low octave"],["f4","Meend, gliding between notes"],["f5","Raghupati on bansuri"]]],
["Guitar",[["g1","Meet the guitar"],["g2","Clean plucking"],["g3","Strumming"],["g4","A little tune in Bhoopali"]]],
["Sitar",[["s1","Meet the sitar"],["s2","Listening to the whole note"],["s3","Sitar and raga"],["s4","Alaap, the slow opening"],["s5","Sitar with tabla"]]],
["Tabla",[["t1","Meet the tabla"],["t2","Right hand bols"],["t3","Left hand, the baya"],["t4","Keherwa taal"],["t5","Dadra taal"],["t6","Tabla and piano together"]]],
["Organ",[["o1","Meet the organ"],["o2","Chords on the organ"],["o3","Legato, joining the notes"],["o4","A small hymn"]]],
["Bells and music box",[["b1","Meet the bell instruments"],["b2","Overlapping the notes"],["b3","Music box melody"]]],
["Mallet instruments",[["ml1","Meet the mallet instruments"],["ml2","Clean strikes"],["ml3","A marimba melody"],["ml4","The vibraphone shimmer"]]],
["Bass",[["bs1","Meet the bass"],["bs2","Bass on the beat"],["bs3","The bass ladder, sa ma pa"],["bs4","Bass styles"]]],
["Violin family",[["vf1","Meet the violin family"],["vf2","Holding a long note"],["vf3","Joining the notes"],["vf4","The cello voice"],["vf5","Raghupati on violin"]]],
["Harp",[["hp1","Meet the harp"],["hp2","Arpeggio, flowing water"],["hp3","A small dream"]]],
["Ensembles and choir",[["en1","Meet the ensembles"],["en2","Ensembles stay behind the song"],["en3","Ensemble and piano together"]]],
["Brass",[["br1","Meet the brass"],["br2","Short and strong"],["br3","A victory call"],["br4","Brass colours"]]],
["Saxophone",[["sx1","Meet the saxophone"],["sx2","Soft beginnings"],["sx3","Talking in short phrases"],["sx4","Raghupati on saxophone"]]],
["Clarinet and reeds",[["rd1","Meet the clarinet family"],["rd2","Clarinet agility"],["rd3","The oboe and the shehnai"],["rd4","A little tune on clarinet"]]],
["Flutes of the world",[["fl1","Flutes of the world"],["fl2","The piccolo"],["fl3","The ocarina"],["fl4","One line, four flutes"]]],
["Synth leads",[["sl1","Meet the synthesizer"],["sl2","A strong line"],["sl3","Finding your sound"]]],
["Synth pads and soundscapes",[["sp1","Meet the pads"],["sp2","Pad chords"],["sp3","Sound effects and atmospheres"]]],
["Folk instruments",[["fk1","Folk instruments of the world"],["fk2","A kalimba tune"],["fk3","The bagpipe"]]],
["Hand percussion",[["pc1","Meet the hand percussion"],["pc2","Woodblock timekeeping"],["pc3","Taiko and steel drum"]]],
["Drum kit",[["dk1","Meet the drum kit"],["dk2","Kick and snare"],["dk3","A new groove"],["dk4","Drums and bass together"]]]];
function curLessons(){return SERIES[st.series][1]}
function lessonLabel(){const L=curLessons();return "Series "+(st.series+1)+" of "+SERIES.length+", "+SERIES[st.series][0]+". Lesson "+(st.lesson+1)+" of "+L.length+", "+L[st.lesson][1]};
function alanScale(){const R=RAGAS[st.raga];return R.notes||[0,2,4,5,7,9,11]}
function alanNote(d){const sc=alanScale(),L=sc.length,base=48+12*st.oct+st.trans;return Math.max(0,Math.min(127,base+12*Math.floor(d/L)+sc[((d%L)+L)%L]))}
let patTimer=null,patStep=0,phrase=[0,1,2,3];
function patIv(){return Math.max(120,stepMs())}
function patPlay(n,dur){if(st.mode===1){window.__patHarm=(window.__patHarm||0)+1;const cv=customOn(19,n);if(cv){setTimeout(()=>customOff(cv),dur);return}}
 if(st.bank>=18){const cv=customOn(st.bank,n);if(cv)setTimeout(()=>customOff(cv),dur)}
 else{synth.noteOn(0,n,100);setTimeout(()=>synth.noteOff(0,n),dur)}}
function aroSeq(){const L=alanScale().length;const q=[];for(let i=0;i<L;i++)q.push(i);for(let i=L-2;i>0;i--)q.push(i);return q}
function patLen(){if(st.patMode===1)return ALANKARS[st.alankar].seq.length;if(st.patMode===2)return aroSeq().length;return 0}
function patTick(){
 if(!st.patMode)return;
 if(st.mode===1&&pv.reps>0&&patLen()&&patStep>=pv.reps*patLen()){singToggle();say('The exercise is finished. Practice stopped.');return}
 const iv=patIv();
 if(st.patMode===1){const A=ALANKARS[st.alankar];patPlay(alanNote(A.seq[patStep%A.seq.length]),Math.min(700,iv*0.9));patStep++;
  if(st.trainer&&patStep%(2*A.seq.length)===0&&st.bpm<200){st.bpm+=5;say("Tempo trainer: "+st.bpm+" beats per minute.")}}
 else if(st.patMode===2){const q=aroSeq();patPlay(alanNote(q[patStep%q.length]),Math.min(900,iv*1.4));patStep++;
  if(st.trainer&&patStep%(2*q.length)===0&&st.bpm<200){st.bpm+=5;say("Tempo trainer: "+st.bpm+" beats per minute.")}}
 else if(st.patMode===3){const ph=patStep%8;
  if(ph%2===0){const semi=[0,7,5,12][Math.floor(patStep/2)%4];const n=Math.max(0,Math.min(127,48+12*st.oct+st.trans+semi));patPlay(n,iv*3.6)}
  patStep++}
 else if(st.patMode===4){const pos=patStep%8;
  if(pos===0){const L=alanScale().length;phrase=[0,0,0,0].map(()=>Math.floor(Math.random()*L))}
  if(pos<4)patPlay(alanNote(phrase[pos]),Math.min(700,iv*0.9));
  patStep++}
 patTimer=setTimeout(patTick,st.patMode===3?(ph=>ph%2===0?4:1)(patStep%8)*iv:iv)}
function startPat(m,ai,quiet){if(st.mode!==1&&(st.perc||st.bank===17)){say("This practice needs a melodic instrument. Choose a melodic bank first.");return}
 stopPat();if(ai!=null)st.alankar=ai;st.patMode=m;patStep=0;
 if(!quiet){
 if(m===1)say(ALANKARS[st.alankar].n+", playing at "+st.bpm+" beats per minute. Alt Shift Enter stops.");
 if(m===2)say("Aroh avaroh loop on, raga "+RAGAS[st.raga].n+", at "+st.bpm+" beats per minute. Alt Shift Enter stops.");
 if(m===3){if(!drone.g){startDrone()}say("Swar sadhana on. The app holds sa, pa, ma and high sa as long tones. Sing with each tone. Alt Shift Enter stops.")}
 if(m===4)say("Call and response on. Alt Shift Enter stops.")}
 patTimer=setTimeout(patTick,250)}

function stopPat(){st.patMode=0;if(patTimer){clearTimeout(patTimer);patTimer=null}}
function startAlan(){startPat(1)}
function stopAlan(){if(st.patMode===1)stopPat();st.alanPlay=false}
const drone={g:null,src:null};
const droneBufs={};
function tanpFile(){return "loops/tanp"+st.droneSa+"_"+(st.droneAcc===7?"pa":st.droneAcc===4?"ma":"sa")+".mp3"}
let packP={};
function getPack(n){if(!packP[n])packP[n]=(async()=>{try{const [ri,rp]=await Promise.all([fetch(n+'.json'),fetch(n+'.pack')]);if(!ri.ok||!rp.ok)return null;return{idx:await ri.json(),buf:await rp.arrayBuffer()}}catch(e){return null}})();return packP[n]}
async function packSlice(n,k){const p=await getPack(n);if(!p||!p.idx[k])return null;const [o,l]=p.idx[k];return p.buf.slice(o,o+l)}
async function loadTanp(f){if(!droneBufs[f]){try{let ab=await packSlice('tanp',f);if(!ab){const r=await fetch(f);if(r.ok)ab=await r.arrayBuffer()}if(ab)droneBufs[f]=await ctx.decodeAudioData(ab)}catch(e){console.log("tanpura load error",f,e.message)}}}
function droneGain(){return pv.tanpOn?0.5*pv.tanp/100:0}
function startDrone(){stopDrone();const g=ctx.createGain();g.gain.value=droneGain();g.connect(master);drone.g=g;
 const f=tanpFile();const b=droneBufs[f];
 const play=()=>{if(drone.g!==g)return;const s=ctx.createBufferSource();s.buffer=droneBufs[f];s.loop=true;s.connect(g);s.start();drone.src=s};
 if(!b){loadTanp(f).then(()=>{if(drone.g===g&&tanpFile()===f)play()});return}
 play()}
function stopDrone(){if(drone.src){try{drone.src.stop()}catch(e){}drone.src=null}if(drone.g){const g=drone.g;drone.g=null;g.gain.setTargetAtTime(0,ctx.currentTime,0.15);setTimeout(()=>{try{g.disconnect()}catch(e){}},900)}}
function droneInfo(){return "Tanpura drone. Sa is "+NN[(48+st.droneSa)%12]+". Companion: "+(st.droneAcc===7?"pa":st.droneAcc===4?"ma":"none, only sa")}
const lessonBufs={};let lessonSrc=null;
async function loadLesson(i){const f="lessons/"+curLessons()[i][0]+".mp3";if(!lessonBufs[f]){try{const r=await fetch(f);if(r.ok)lessonBufs[f]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){}}}
function playLesson(){stopLesson(true);const i=st.lesson;const f="lessons/"+curLessons()[i][0]+".mp3";const b=lessonBufs[f];
 if(!b){say(lessonLabel()+". Loading.");st.wantLesson=true;loadLesson(i).then(()=>{if(st.wantLesson&&st.lesson===i)playLesson()});return}
 st.wantLesson=false;lesT0=ctx.currentTime;lessonSrc=ctx.createBufferSource();lessonSrc.buffer=b;lessonSrc.connect(master);
 lessonSrc.onended=()=>{lessonSrc=null;say("Lesson finished. Alt Shift L plays it again, Alt Shift N for the next lesson, Alt Shift J for the next series.")};
 lessonSrc.start();say(lessonLabel()+". Playing. Alt Shift L stops.")}
function stopLesson(ann){if(lessonSrc){lessonSrc.onended=null;try{lessonSrc.stop()}catch(e){}lessonSrc=null;if(ann)say("Lesson stopped.")}st.wantLesson=false}
const PAGES=['live.html','practice.html','learning.html'];
const PAGE={live:0,practice:1,learning:2}[document.body.dataset.page]||0;
function goHome(){location.href='index.html'}
function goPage(i){if(i===st.mode){say(MODES[i]+" page. You are already here.");return}location.href=PAGES[i]}
function pageExtra(){return st.mode===1?("Singing practice. Raga "+RAGAS[st.raga].n+". Alt Shift F and G change the raga, Alt Shift Q and E choose the exercise, Alt Shift Enter starts everything."):st.mode===2?(lessonLabel()+". Alt Shift L plays it."):"Free playing."}

function noteFor(code){const i=KEYIDX[code];if(i===undefined)return -1;
 if(st.perc)return Math.max(27,Math.min(87,35+i+12*st.oct));
 if(st.mode===1){const R=RAGAS[st.raga];if(R.notes){const L=R.notes.length;return Math.max(0,Math.min(127,48+12*st.oct+st.trans+12*Math.floor(i/L)+R.notes[i%L]))}}
 return Math.max(0,Math.min(127,48+i+12*st.oct+st.trans))}
// taal engine
let step=0,timer=null,nextT=0;
function stepMs(){const t=TAALS[st.taal];return 60000/st.bpm/t.sub}
const bufs={};
async function loadTabla(){const names=["ghe1","ghe2","ghe3","ghe4","ghe5","ghe6","ghe7","ghe8","tun1","tun2","tun3","na","na_o","na_s","te1","te2","te_m","te_ne","ke1","ke2","ke3","tas1","tas2","tas3","dhec","re"];
 for(const n of names){if(bufs[n])continue;try{const r=await fetch('tabla/tabla_'+n+'.wav');bufs[n]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){console.log('tabla load error',n,e.message)}}}
function tabMul(){return pv.tabOn?pv.tab/80:0}
function sample(n,g,when){const b=bufs[n];if(!b)return false;const s=ctx.createBufferSource();s.buffer=b;const gn=ctx.createGain();gn.gain.value=g*tabMul();s.connect(gn);gn.connect(master);s.start(when);return true}
function playStep(delay){const t=TAALS[st.taal];const toks=t.p.split(" ");const tok=toks[step%toks.length];
 if(tok!=="."){const when=ctx.currentTime+Math.max(0,delay)/1000;for(const ch of tok){
  if(SMP[ch]&&bufs[SMP[ch][0][0]]){SMP[ch].forEach(([n,g])=>sample(n,g*0.9,when))}
  else (STR[ch]||[]).forEach(([n,v])=>{setTimeout(()=>{synth.noteOn(14,n,v);setTimeout(()=>synth.noteOff(14,n),120)},Math.max(0,delay))})}}
 step=(step+1)%toks.length}
function tick(){const now=performance.now();while(st.playing&&now+70>=nextT){playStep(nextT-now);nextT+=stepMs();if(nextT<now-500)nextT=now}}
const loopBufs={};let loopSrc=null,loopG=null;function applyTab(){if(loopG)loopG.gain.value=tabMul()}
async function loadLoop(f){if(!loopBufs[f]){try{const r=await fetch(f);loopBufs[f]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){console.log("loop load error",e.message)}}}
function startLoop(f){const b=loopBufs[f];if(!b){say("Loading the recording. It starts in a moment.");loadLoop(f).then(()=>{if(st.playing&&TAALS[st.taal].loop===f)startLoop(f)});return}
 stopLoop();loopSrc=ctx.createBufferSource();loopSrc.buffer=b;loopSrc.loop=true;const lg=ctx.createGain();lg.gain.value=tabMul();loopG=lg;loopSrc.connect(lg);lg.connect(master);loopSrc.start()}
function stopLoop(){if(loopSrc){try{loopSrc.stop()}catch(e){}loopSrc=null}}
function startTaal(){const t=TAALS[st.taal];if(t.loop){startLoop(t.loop);st.playing=true;return}st.playing=true;step=0;nextT=performance.now()+80;if(!timer)timer=setInterval(tick,8);}
function stopTaal(){st.playing=false;stopLoop();if(timer){clearInterval(timer);timer=null}}
function taalInfo(){const t=TAALS[st.taal];if(t.loop)return t.n+", a real tabla recording by Rishi Verma at its own fixed tempo, looped. The tempo keys do not change it";return "Taal "+t.n+", "+t.b+" beats, "+st.bpm+" beats per minute"}

const ASL=[
["Backspace","goHome","Back to the Home page",null],
["Digit1","modeJump1","Open the Live page",null],
["Digit2","modeJump2","Open the Practice page",null],
["Digit3","modeJump3","Open the Learning page",null],
["KeyM","modeCycle","Next page: Live, Practice, Learning",null],
["Slash","openKeys","Open the full list of keys",null],
["KeyX","toggleIH","Input help on or off: every key tells you what it does without doing it",null],
["KeyA","voiceToggle","Self-voicing on or off: the app speaks every announcement in Marathi",null],
["KeyI","statusNow","Say the current status",null],
["Digit0","testSound","Test my sound: plays a short scale and says that sound is working",null],
["Minus","tempoDown","Tempo down by 5",null],
["Equal","tempoUp","Tempo up by 5",null],
["ArrowLeft","transDown","Transpose down one semitone",null],
["ArrowRight","transUp","Transpose up one semitone",null],
["ArrowUp","volUp","Volume up",null],
["ArrowDown","volDown","Volume down",null],
["Space","pauseAll","Pause everything that is playing. Press again to resume",null],
["KeyV","toggleSticky","Sticky sustain pedal on or off",null],
["KeyU","toggleMidi","MIDI keyboard on or off (Chrome and Edge)",null],
["KeyC","sectionCycle","Next section of this mode",null],
["KeyR","recToggle","Start or stop recording. Live: everything you play. Practice: your voice from the microphone together with the backing",[0,1]],
["KeyP","playTake","Play the recording, or stop playback",[0,1]],
["KeyS","saveMp3","Save the recording as an MP3 file",[0,1]],
["KeyW","saveWav","Save the recording as a WAV file",[0,1]],
["KeyK","keepTake","Keep the recording in this browser. You are asked for a name",[0,1]],
["BracketLeft","takePrev","Previous kept recording. It loads, then Alt Shift P plays it",[0,1]],
["BracketRight","takeNext","Next kept recording",[0,1]],
["Delete","takeDel","Delete the loaded kept recording. Press twice to confirm",[0,1]],
["KeyT","taalToggle","Start or stop the taal",[0]],
["Comma","taalPrev","Previous taal",[0,1]],
["Period","taalNext","Next taal",[0,1]],
["KeyD","percToggle","Percussion mode on or off",[0]],
["KeyN","kitNext","Next drum kit",[0]],
["KeyB","kitPrev","Previous drum kit",[0]],
["KeyG","ragaNext","Practice: next raga",[1]],
["KeyF","ragaPrev","Practice: previous raga",[1]],
["KeyE","exNext","Practice: next exercise",[1]],
["KeyQ","exPrev","Practice: previous exercise",[1]],
["KeyY","saUp","Practice: drone sa note up",[1]],
["KeyH","saDown","Practice: drone sa note down",[1]],
["KeyO","droneToggle","Practice: tanpura drone on or off",[1]],
["Enter","singToggle","Practice: start or stop the singing practice. Drone, taal and exercise all start together",[1]],
["KeyD","harmToggle","Practice: harmonium on or off",[1]],
["KeyT","tabToggle","Practice: tabla on or off",[1]],
["KeyJ","harmDown","Practice: harmonium volume down",[1]],
["KeyL","harmUp","Practice: harmonium volume up",[1]],
["KeyB","tabDown","Practice: tabla volume down",[1]],
["KeyN","tabUp","Practice: tabla volume up",[1]],
["Semicolon","tanpDown","Practice: tanpura volume down",[1]],
["Quote","tanpUp","Practice: tanpura volume up",[1]],
["Digit4","micDown","Practice: microphone volume down",[1]],
["Digit5","micUp","Practice: microphone volume up",[1]],
["Digit6","repsCycle","Practice: change how many times the exercise repeats",[1]],
["KeyZ","trainerToggle","Practice: tempo trainer on or off",[1]],
["KeyL","lessonToggle","Learning: play or stop the lesson",[2]],
["KeyN","lessonNext","Learning: next lesson",[2]],
["KeyB","lessonPrev","Learning: previous lesson",[2]],
["KeyJ","seriesNext","Learning: next series",[2]],
["KeyF","seriesPrev","Learning: previous series",[2]]];
const OLDCTRL={KeyS:"That moved. Alt Shift S saves the recording as an MP3.",KeyP:"That moved. Alt Shift P plays the recording.",KeyA:"That moved. Alt Shift E chooses the next exercise in Practice mode.",KeyI:"That moved. Alt Shift Z is the tempo trainer.",KeyY:"That moved. Alt Shift Y raises the drone sa.",KeyM:"That moved. Alt Shift L plays the lesson in Learning mode.",KeyV:"That moved. Alt Shift B goes to the previous lesson.",KeyB:"That moved. Alt Shift N goes to the next lesson.",Enter:"That moved. Alt Shift Enter starts the singing practice in Practice mode.",BracketLeft:"That moved. Alt Shift Left bracket opens the previous kept recording.",BracketRight:"That moved. Alt Shift Right bracket opens the next kept recording.",Delete:"That moved. Alt Shift Delete deletes the kept recording."};
const OLDF={F1:"That moved. Alt Shift Slash opens the list of keys.",F2:"That moved. Alt Shift Minus lowers the tempo.",F3:"That moved. Alt Shift Equals raises the tempo.",F4:"That moved. Alt Shift T starts or stops the taal.",F5:"That moved. Alt Shift Comma chooses the previous taal.",F6:"That moved. Alt Shift Period chooses the next taal.",F7:"That moved. Alt Shift D switches percussion.",F8:"That moved. Alt Shift B chooses the previous kit.",F9:"That moved. Alt Shift N chooses the next kit.",F10:"That moved. Alt Shift A switches self-voicing.",F11:"That moved. Alt Shift R starts or stops recording.",F12:"That moved. Alt Shift I says the status."};
function asRun(e,c){if(e.repeat)return;let g=null,other=null;
 for(const r of ASL){if(r[0]!==c)continue;if(!r[3])g=r;else if(r[3].indexOf(st.mode)>=0){g=r;break}else if(!other)other=r}
 if(!g&&!other){say("No command on that key. Alt Shift Slash opens the list of keys.");return}
 if(!g&&other){if(st.ih){say(other[2]+".")}else say("That works on the "+[...new Set(ASL.filter(r=>r[0]===c&&r[3]).flatMap(r=>r[3]))].map(i=>MODES[i]).join(" or ")+" page. Alt Shift "+(other[3][0]+1)+" opens it.");return}
 if(st.ih){if(g[1]==='toggleIH'||g[1]==='openKeys'){FN[g[1]](e)}else say(g[2]+".");return}
 FN[g[1]](e)}
function openKeys(){location.href='keys.html'}

/* ---- Self-voicing engine (Marathi clips), latest-wins ---- */
const voice={on:true,buf:{},cur:null,pend:null,miss:0};
function stopVoice(){if(voice.cur){const c=voice.cur;voice.cur=null;try{c.onended=null;c.stop()}catch(e){}}}
async function vclip(id){const c=voice.buf[id];if(c!==undefined)return c;
 voice.buf[id]=null;
 try{let ab=await packSlice('clips',id);if(!ab){const r=await fetch('clips/'+id+'.mp3');if(!r.ok)throw 0;ab=await r.arrayBuffer()}const b=await ctx.decodeAudioData(ab);voice.buf[id]=b;return b}
 catch(e){voice.buf[id]=false;voice.miss++;return false}}
function vplayBuf(b){return new Promise(res=>{const src=ctx.createBufferSource();src.buffer=b;src.connect(voiceOut||master);voice.cur=src;
 src.onended=()=>{if(voice.cur===src)voice.cur=null;res(true)};try{src.start()}catch(e){res(false)}})}
async function vseq(ids){const my=voice.pend=ids;stopVoice();
 for(const id of ids){if(voice.pend!==my)return;
  const b=await vclip(id);if(voice.pend!==my)return;
  if(b)await vplayBuf(b);if(voice.pend!==my)return}}
/* sayV: announce with clips plus the same live-region text; TTS fallback when a clip is missing; never silent. */

/* Map announcement text to the Marathi clips. Unmapped text is only shown/read through the live region. */
const VR0=[[/^Recording started: your voice/,()=>['p.rec.start']],[/^Recording stopped, \d+ seconds\. Alt Shift P plays it back/,()=>['p.rec.stop']],[/^Recording finished/,()=>['p.rec.finished']],
[/^Asking for the microphone/,()=>['p.mic.ask']],[/^The microphone is not available/,()=>['p.mic.denied']],
[/^(Tanpura|Harmonium|Tabla|Microphone) volume (\d+)/,m=>['p.vol.'+{Tanpura:'tanp',Harmonium:'harm',Tabla:'tab',Microphone:'mic'}[m[1]],'n.'+m[2]]],
[/^Harmonium on/,()=>['p.on.harm']],[/^Harmonium off/,()=>['p.off.harm']],[/^Tabla on/,()=>['p.on.tab']],[/^Tabla off/,()=>['p.off.tab']],[/^Tanpura on/,()=>['p.on.tanp']],[/^Tanpura off/,()=>['a.droneoff']],
[/^Repeat endlessly/,()=>['p.reps.endless']],[/^Repeat (\d+) times/,m=>['p.reps.n','n.'+m[1],'p.times']]];
const VR=VR0.concat([[/^Musical Keyboard, (Live|Practice|Learning) page/,m=>['mode.'+m[1].toLowerCase()]],
[/^All notes off/,()=>['a.alloff']],[/^Paused/,()=>['a.paused']],[/^Resumed/,()=>['a.resumed']],
[/^Nothing is playing/,()=>['a.nothingplaying']],[/^Sound is working/,()=>['a.soundok']],
[/^Singing practice stopped\. All notes off/,()=>['a.alloffsing']],[/^Singing practice stopped/,()=>['a.singoff']],[/^Singing practice started/,()=>['a.singon']],
[/^Singing practice needs a melodic|^This practice needs a melodic/,()=>['a.singneedmel']],
[/^Tanpura drone off/,()=>['a.droneoff']],[/^Taal stopped/,()=>['a.taalstop']],
[/^Recording started/,()=>['a.recstart']],[/^Recording stopped automatically/,()=>['a.recauto']],[/^Recording stopped/,()=>['a.recstop']],
[/^Nothing to play/,()=>['a.nothingplay']],[/^Nothing to save/,()=>['a.nothingsave']],[/^Nothing to keep/,()=>['a.nothingkeep']],
[/^Stop the recording first/,()=>['a.stoprec']],[/^Playing the recording/,()=>['a.playrec']],
[/^Playback finished, but/,()=>['a.playfinshort']],[/^Playback finished/,()=>['a.playfin']],[/^Playback stopped/,()=>['a.playstop']],
[/^Preparing /,()=>['a.preparing']],[/^Saving /,()=>['a.saving']],[/^Save failed/,()=>['a.savefail']],
[/^Keep cancelled/,()=>['a.keepcancel']],[/^Kept /,()=>['a.kept']],[/^Could not keep/,()=>['a.keepfail']],
[/^No kept recordings yet/,()=>['a.nokept']],[/^No kept recording is loaded/,()=>['a.nokeptloaded']],
[/^Lesson stopped/,()=>['a.lessonstop']],[/^Lesson finished/,()=>['a.lessonfin']],
[/^MIDI keyboard off/,()=>['a.midioff']],[/^MIDI access was not allowed/,()=>['a.mididenied']],[/^MIDI devices changed/,()=>['a.midichanged']],
[/^Sticky sustain on/,()=>['a.stickyon']],[/^Sticky sustain off/,()=>['a.stickyoff']],
[/^Self-voicing on/,()=>['a.selfvoiceon']],
[/^No command on that key/,()=>['a.nocmd']],[/^Octave and transpose reset/,()=>['a.octreset']],
[/^Loading the recording/,()=>['a.loadingrec']],
[/^Tempo trainer: (on|off)/i,m=>[m[1].toLowerCase()==='on'?'a.traineron':'a.traineroff']],
[/^Percussion mode on/,()=>['a.percon']],[/^Percussion mode off/,()=>['a.percoff']],
[/^Raga (.+?)(:|\.)/,m=>{const i=RAGAS.findIndex(r=>r.n===m[1]);return i>=0?['raga.'+i]:null}],
[/^Taal (.+?)(,|\.)/,m=>{const i=TAALS.findIndex(r=>r.n===m[1]);return i>=0?['taal.'+i]:null}],
[/^Bank (\d+),/,m=>{const i=+m[1]-1;return i>=0&&i<20?['bank.'+i]:null}],
[/^(Tempo|Volume|Octave|Transpose) (-?\d+)/,m=>{const w={Tempo:'w.tempo',Volume:'w.volume',Octave:'w.octave',Transpose:'w.transpose'}[m[1]];let v=+m[2];const o=[w];if(v<0){o.push('w.minus');v=-v}if(v>100&&!(v<=300&&v%5===0))return null;o.push('n.'+v);return o}]]);
function vmap(t){for(const [re,fn] of VR){const m=re.exec(t);if(m){const r=fn(m);if(r)return r}}return null}
function sayV(ids,t,fast){say(t,fast);
 if(!st.voice||!ids||!ids.length)return;
 if(ids.some(id=>voice.buf[id]===false)){if(speechOk){speechSynthesis.cancel();try{speechSynthesis.speak(new SpeechSynthesisUtterance(t))}catch(e){}}return}
 vseq(ids)}
/* number -> clip ids */
function vnum(n){const out=[];if(n<0){out.push('w.minus');n=-n}
 if(n>=100){out.push('n.'+(Math.floor(n/100)*100));n%=100;if(n===0)return out}
 out.push('n.'+n);return out}
function vpreload(ids){ids.forEach(id=>{vclip(id)})}
const FN={testSound:()=>testSound(),toggleSticky:()=>toggleSticky(),toggleIH:()=>toggleIH(),keepTake:()=>keepTake(),takePrev:()=>takeBrowse(-1),takeNext:()=>takeBrowse(1),takeDel:()=>takeDel(),toggleMidi:()=>toggleMidi(),openKeys:()=>openKeys(),
modeJump1:()=>goPage(0),modeJump2:()=>goPage(1),modeJump3:()=>goPage(2),modeCycle:()=>goPage((st.mode+1)%MODES.length),goHome:()=>goHome(),sectionCycle:()=>sectionCycle(),
voiceToggle:()=>voiceToggle(),statusNow:()=>statusNow(),tempoDown:()=>tempoBy(-1),tempoUp:()=>tempoBy(1),transDown:()=>transBy(-1),transUp:()=>transBy(1),volDown:()=>volBy(-1),volUp:()=>volBy(1),pauseAll:()=>pauseAll(),
recToggle:()=>recToggle(),harmToggle:()=>pvToggle('harmOn','Harmonium','f_onharm'),tabToggle:()=>pvToggle('tabOn','Tabla','f_ontab'),
harmDown:()=>pvVol('harm','Harmonium',-10,'f_vharm'),harmUp:()=>pvVol('harm','Harmonium',10,'f_vharm'),tabDown:()=>pvVol('tab','Tabla',-10,'f_vtab'),tabUp:()=>pvVol('tab','Tabla',10,'f_vtab'),
tanpDown:()=>pvVol('tanp','Tanpura',-10,'f_vtanp'),tanpUp:()=>pvVol('tanp','Tanpura',10,'f_vtanp'),micDown:()=>pvVol('mic','Microphone',-10,'f_vmic'),micUp:()=>pvVol('mic','Microphone',10,'f_vmic'),repsCycle:()=>repsCycle(),
playTake:()=>togglePlay(),saveMp3:()=>saveTake("mp3"),saveWav:()=>saveTake("wav"),taalToggle:()=>taalToggle(),taalPrev:()=>taalNav(-1),taalNext:()=>taalNav(1),percToggle:()=>percToggle(),kitNext:()=>kitNav(1),kitPrev:()=>kitNav(-1),
ragaNext:()=>ragaNav(1),ragaPrev:()=>ragaNav(-1),exNext:()=>exGo(1),exPrev:()=>exGo(-1),saUp:()=>saNav(1),saDown:()=>saNav(-1),droneToggle:()=>droneToggle(),singToggle:()=>singToggle(),trainerToggle:()=>trainerToggle(),
lessonToggle:()=>lessonToggle(),lessonNext:()=>lessonNav(1),lessonPrev:()=>lessonNav(-1),seriesNext:()=>seriesNav(1),seriesPrev:()=>seriesNav(-1)};
function sectionCycle(){const L=SUBS[st.mode];if(!L||L.length<2){say("This mode has one section only.");return}subSet(st.mode,(subSt[st.mode]+1)%L.length)}
function tempoBy(d){if(TAALS[st.taal].loop){say("This is a real recording. The tempo cannot be changed.");return}st.bpm=Math.max(30,Math.min(300,st.bpm+5*d));showNow();sayF("Tempo "+st.bpm+" beats per minute")}
function transBy(d){st.trans=Math.max(-12,Math.min(12,st.trans+d));apply();sayF("Transpose "+st.trans)}
function volBy(d){st.vol=Math.max(8,Math.min(127,st.vol+8*d));apply();sayF("Volume "+st.vol)}
function taalToggle(){if(st.playing){stopTaal();showNow();say("Taal stopped")}else{startTaal();showNow();say(TAALS[st.taal].loop?("Playing "+taalInfo()):(taalInfo()+", started"))}}
function taalNav(d){st.taal=(st.taal+d+TAALS.length)%TAALS.length;step=0;if(st.playing&&TAALS[st.taal].loop){stopTaal();showNow();say(taalInfo()+". Stopped. Alt Shift T starts.")}else{showNow();say(taalInfo()+(st.playing?", playing":""))}}
function percToggle(){st.perc=!st.perc;allOff();apply();say(st.perc?"Percussion mode on. "+KITS[st.kit][1]:"Percussion mode off. "+describe())}
function kitNav(d){st.kit=(st.kit+d+KITS.length)%KITS.length;apply();sayF(KITS[st.kit][1])}
function voiceToggle(){st.voice=!st.voice;if(!st.voice){stopVoice();if(speechOk)speechSynthesis.cancel()}say(st.voice?"Self-voicing on. The app now speaks every announcement in Marathi.":"Self-voicing off. Only your screen reader speaks.")}
function statusNow(){say(describe()+". Octave "+st.oct+", transpose "+st.trans+", volume "+st.vol+". "+taalInfo()+", "+(st.playing?"playing":"stopped")+(rec.on?". Recording, "+recDur()+" seconds":""))}
/* Practice: record my singing (microphone) together with the backing */
const mic={stream:null,src:null,g:null,started:false};
async function micStart(){if(mic.stream)return true;
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  if(ctx.state==='suspended')await ctx.resume();
  mic.stream=stream;mic.src=ctx.createMediaStreamSource(stream);mic.g=ctx.createGain();mic.g.gain.value=pv.mic/100*1.5;mic.src.connect(mic.g);mic.g.connect(tapNode);return true}
 catch(e){return false}}
function micStop(){try{if(mic.src)mic.src.disconnect();if(mic.g)mic.g.disconnect();if(mic.stream)mic.stream.getTracks().forEach(t=>t.stop())}catch(e){}mic.stream=null;mic.src=null;mic.g=null}
async function pRecToggle(){
 if(rec.on){rec.on=false;micStop();const was=sing.on;if(was)singToggle();
  say("Recording stopped, "+recDur()+" seconds. Alt Shift P plays it back. Alt Shift S saves it as an MP3. Alt Shift W saves a WAV file. Alt Shift K keeps it in your list.");return}
 if(playSrc)togglePlay();
 say("Asking for the microphone. If the browser asks, choose Allow.");
 const ok=await micStart();
 if(!ok){say("The microphone is not available. Allow microphone access for this page in the browser, then press Alt Shift R again.");return}
 resetTake();rec.on=true;if(!sing.on)singToggle();
 say("Recording started: your voice and the backing together. Use headphones so the backing does not leak into the microphone. Alt Shift R stops.")}
function recToggle(){if(st.mode===1)return pRecToggle();if(playSrc)togglePlay();
 if(rec.on){rec.on=false;say("Recording stopped, "+recDur()+" seconds. Alt Shift S saves it as an MP3, Alt Shift W as a WAV file, Alt Shift P plays it.")}
 else{resetTake();rec.on=true;say("Recording started. Everything you play is recorded. Alt Shift R stops.")}}
function trainerToggle(){st.trainer=!st.trainer;say(st.trainer?("Tempo trainer on. During alankar or aroh avaroh, the tempo rises by 5 every two rounds, up to 200."):("Tempo trainer off. Tempo stays "+st.bpm+"."))}
function ragaNav(d){st.raga=(st.raga+d+RAGAS.length)%RAGAS.length;say("Raga "+RAGAS[st.raga].n+": "+RAGAS[st.raga].sar);showNow()}
function saNav(d){st.droneSa=(st.droneSa+d+12)%12;if(drone.g)startDrone();say(droneInfo())}
function droneToggle(){if(drone.g){stopDrone();say("Tanpura drone off.")}else{startDrone();say(droneInfo()+". On. Alt Shift O stops it.")}}
function lessonToggle(){if(lessonSrc){stopLesson(true)}else{playLesson()}}
function lessonNav(d){st.lesson=(st.lesson+d+curLessons().length)%curLessons().length;playLesson()}
function seriesNav(d){st.series=(st.series+d+SERIES.length)%SERIES.length;st.lesson=0;say("Series "+(st.series+1)+" of "+SERIES.length+", "+SERIES[st.series][0]+". "+curLessons().length+" lessons.");playLesson()}
/* Singing practice: playback only. One key starts drone + taal + exercise together. */
const sing={on:false};
const EXS=ALANKARS.map((a,i)=>({t:1,i:i,n:a.n})).concat([{t:2,i:0,n:"Raga aroh avaroh"},{t:3,i:0,n:"Swar sadhana"}]);
function exGo(d){st.ex=(st.ex+d+EXS.length)%EXS.length;const x=EXS[st.ex];say("Exercise "+(st.ex+1)+" of "+EXS.length+": "+x.n+(sing.on?". Restarting.":"."));if(sing.on)startPat(x.t,x.t===1?x.i:null,true)}
function singToggle(){if(sing.on){if(rec.on&&st.mode===1){rec.on=false;micStop();setTimeout(()=>say('Recording finished, '+recDur()+' seconds. Alt Shift P plays it back. Alt Shift S saves it as an MP3.'),900)}sing.on=false;stopPat();if(st.playing)stopTaal();stopDrone();showNow();say("Singing practice stopped.");return}
 if(st.mode!==1&&(st.perc||st.bank===17)){say("Singing practice needs a melodic instrument. Choose a melodic bank with Page Up and Page Down first.");return}
 const x=EXS[st.ex];sing.on=true;startDrone();if(!st.playing)startTaal();startPat(x.t,x.t===1?x.i:null,true);showNow();
 say("Singing practice started. Raga "+RAGAS[st.raga].n+". Exercise: "+x.n+". "+TAALS[st.taal].n+" taal at "+st.bpm+" beats per minute. Sa is "+NN[(48+st.droneSa)%12]+". Sing along. Alt Shift Enter stops everything.")}
/* Universal pause/resume */
const pz={on:false,sing:false,pat:0,taal:false,drone:false,les:null,play:null};
function pauseAll(){if(pz.on){resumeAll();return}
 let any=false;pz.sing=sing.on;pz.pat=st.patMode;pz.taal=st.playing;pz.drone=!!drone.g;pz.les=null;pz.play=null;
 if(st.patMode){stopPat();any=true}sing.on=false;
 if(st.playing){stopTaal();any=true}
 if(drone.g){drone.g.gain.setTargetAtTime(0,ctx.currentTime,0.05);any=true}
 if(lessonSrc){pz.les={b:lessonSrc.buffer,off:ctx.currentTime-lesT0};stopLesson(false);any=true}
 if(playSrc){pz.play={b:playSrc.buffer,off:ctx.currentTime-playT0};playSrc.onended=null;try{playSrc.stop()}catch(e){}playSrc=null;any=true}
 if(!any){say("Nothing is playing.");return}
 pz.on=true;say("Paused. Alt Shift Space resumes.")}
function resumeAll(){pz.on=false;
 if(pz.drone&&drone.g)drone.g.gain.setTargetAtTime(droneGain(),ctx.currentTime,0.05);
 if(pz.taal)startTaal();
 if(pz.les){const q=ctx.createBufferSource();q.buffer=pz.les.b;q.connect(master);q.onended=()=>{if(lessonSrc===q)lessonSrc=null};lessonSrc=q;lesT0=ctx.currentTime-pz.les.off;q.start(0,Math.max(0,pz.les.off))}
 if(pz.play){const q=ctx.createBufferSource();q.buffer=pz.play.b;q.connect(master);q.onended=()=>{if(playSrc===q){playSrc=null;say("Playback finished")}};playSrc=q;playT0=ctx.currentTime-pz.play.off;q.start(0,Math.max(0,pz.play.off))}
 if(pz.pat){startPat(pz.pat,null,true);if(pz.sing)sing.on=true}
 say("Resumed.")}

function testSound(){if(!st.ready)return;allOff();[60,62,64,65,67,69,71,72].forEach((n,i)=>{setTimeout(()=>{synth.noteOn(14,n,90);setTimeout(()=>synth.noteOff(14,n),180)},i*140)});setTimeout(()=>say("Sound is working."),8*140+250)}
function toggleSticky(){st.sticky=!st.sticky;if(st.sticky){synth.controllerChange(0,64,127);synth.controllerChange(9,64,127);st.sustain=true;say("Sticky sustain on. The pedal stays down. Alt Shift V turns it off.")}else{st.sustain=false;synth.controllerChange(0,64,0);synth.controllerChange(9,64,0);for(const [n,v] of cvoices){customOff(v)}cvoices.clear();say("Sticky sustain off.")}}
function toggleIH(){st.ih=!st.ih;if(st.ih)allOff();say(st.ih?"Input help on. Press any key to hear what it does. It will not do it. Alt Shift Slash leaves input help.":"Input help off. Keys work normally.")}
const PL={ArrowLeft:"Octave down",ArrowRight:"Octave up",ArrowUp:"Next instrument, or next kit in percussion mode",ArrowDown:"Previous instrument, or previous kit in percussion mode",PageUp:"Previous bank",PageDown:"Next bank",Escape:"All notes off. Also stops the singing practice",Space:"Sustain pedal while held",Home:"Reset octave and transpose to zero",Comma:"A note key",Period:"A note key",Enter:"Not used on its own. Alt Shift Enter starts the singing practice in Practice mode",Backquote:"Not used anymore. Commands are Alt and Shift held together, then one key",Backslash:"Not used anymore. Commands are Alt and Shift held together, then one key"};

function ihPlain(e,c){if(c==="Tab"||/^(Shift|Control|Alt|Meta|CapsLock|NumLock|Insert)/.test(c))return false;
 let t=PL[c];if(KEYIDX[c]!==undefined){const i=KEYIDX[c];t=st.perc?("Plays a drum or percussion sound"):st.bank===17?("Plays tabla stroke "+(TABLAK[i]||TABLAK[0])[0]):("Plays note "+NN[i%12]+(i>=12?", higher octave":""))}
  e.preventDefault();say(t?t+".":"This key does nothing in the app.");return true}

/* ---- kept recordings (IndexedDB) ---- */
const tk={list:[],i:-1,armed:0};
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('kb-takes',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('m',{keyPath:'id'});d.createObjectStore('d',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
const idbReq=q=>new Promise((res,rej)=>{q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
async function tkRefresh(){const d=await idb();tk.list=(await idbReq(d.transaction('m').objectStore('m').getAll())).sort((a,b)=>a.id-b.id);d.close()}
async function keepTake(){try{
 if(rec.frames<2000){say("Nothing to keep. Alt Shift R records first.");return}
 if(rec.on){say("Stop the recording first.");return}
 if(recDur()>600){say("This recording is longer than 10 minutes. Save it as an MP3 instead, Alt Shift S.");return}
 let name=null;try{name=window.prompt("Name for this recording","Recording")}catch(e){}
 if(name===null&&typeof window.prompt==='function'){say("Keep cancelled.");return}
 name=(name||"").replace(/[^\w .-]+/g,"").trim()||("Recording "+new Date().toLocaleString());
 const [L,R]=collectTake();const q=a=>{const o=new Int16Array(a.length);for(let i=0;i<a.length;i++){const v=Math.max(-1,Math.min(1,a[i]));o[i]=v<0?v*32768:v*32767}return o};
 const id=Date.now();const d=await idb();const tx=d.transaction(['m','d'],'readwrite');
 tx.objectStore('m').put({id,name,dur:recDur(),sr:ctx.sampleRate,date:new Date().toISOString()});tx.objectStore('d').put({id,L:q(L),R:q(R)});
 await new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)});d.close();rec.saved=true;
 await tkRefresh();tk.i=tk.list.findIndex(x=>x.id===id);say("Kept "+name+", "+recDur()+" seconds, in this browser. "+tk.list.length+" kept. Alt Shift Left or Right bracket browses them.")}catch(err){say("Could not keep the recording: "+(err&&err.message||err))}}
async function takeBrowse(dir){try{await tkRefresh();if(!tk.list.length){say("No kept recordings yet. Alt Shift K keeps the current one.");return}
 tk.i=tk.i<0?(dir>0?0:tk.list.length-1):(tk.i+dir+tk.list.length)%tk.list.length;const m=tk.list[tk.i];const d=await idb();const x=await idbReq(d.transaction('d').objectStore('d').get(m.id));d.close();
 const f=a=>{const o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]/32768;return o};
 if(playSrc)togglePlay();rec.on=false;rec.chunks=[[f(x.L),f(x.R)]];rec.frames=x.L.length;rec.saved=true;tk.armed=0;
 say("Kept recording "+(tk.i+1)+" of "+tk.list.length+", "+m.name+", "+m.dur+" seconds, loaded. Alt Shift P plays it, Alt Shift S saves it as an MP3.")}catch(err){say("Could not open kept recordings: "+(err&&err.message||err))}}
async function takeDel(){try{await tkRefresh();if(tk.i<0||!tk.list[tk.i]){say("No kept recording is loaded. Use Alt Shift Left or Right bracket to open one.");return}
 const m=tk.list[tk.i];if(tk.armed!==m.id){tk.armed=m.id;say("Press Alt Shift Delete again to delete "+m.name+". Anything else cancels.");return}
 const d=await idb();const tx=d.transaction(['m','d'],'readwrite');tx.objectStore('m').delete(m.id);tx.objectStore('d').delete(m.id);await new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});d.close();tk.armed=0;tk.i=-1;await tkRefresh();say("Deleted "+m.name+". "+tk.list.length+" kept recordings left.")}catch(err){say("Could not delete: "+(err&&err.message||err))}}
/* ---- Web MIDI ---- */
const midi={acc:null,on:false,held:new Map()};
function midiHandle(ev){if(!midi.on||!st.ready)return;const [a,n,v]=ev.data;const t=a&0xF0;
 if(t===0x90&&v>0){if(ctx.state!=='running')ctx.resume();midi.held.get(n)&&midiOff(n);
  if(st.perc){synth.noteOn(9,Math.max(27,Math.min(87,n)),v);midi.held.set(n,{ch:9,n:Math.max(27,Math.min(87,n))});return}
  if(st.bank===17){const e2=TABLAK[((n-48)%TABLAK.length+TABLAK.length)%TABLAK.length];e2[1].forEach(nm=>sample(nm,Math.max(0.2,v/127),0));say(e2[0]);return}
  const m=Math.max(0,Math.min(127,n+st.trans+12*st.oct));
  if(st.bank>=18){const cv=customOn(st.bank,m);if(cv)midi.held.set(n,{cv});return}
  synth.noteOn(0,m,v);midi.held.set(n,{ch:0,n:m})}
 else if(t===0x80||(t===0x90&&v===0)){midiOff(n)}
 else if(t===0xB0&&n===64){const on=v>=64;st.sustain=on;synth.controllerChange(0,64,on?127:0);synth.controllerChange(9,64,on?127:0)}}
function midiOff(n){const h=midi.held.get(n);if(!h)return;midi.held.delete(n);if(h.cv){customOff(h.cv)}else synth.noteOff(h.ch,h.n)}
function midiBind(){const ins=[...midi.acc.inputs.values()];ins.forEach(i=>{i.onmidimessage=midiHandle});return ins}
async function toggleMidi(){
 if(midi.on){midi.on=false;midi.held.forEach((v,n)=>midiOff(n));say("MIDI keyboard off.");return}
 if(!navigator.requestMIDIAccess){say("This browser does not support MIDI keyboards. Use Chrome or Edge.");return}
 try{if(!midi.acc){midi.acc=await navigator.requestMIDIAccess();midi.acc.onstatechange=()=>{if(midi.on){const n=midiBind().length;say("MIDI devices changed. "+n+" connected.")}}}
  const ins=midiBind();midi.on=true;say(ins.length?("MIDI keyboard on. "+ins.length+" device"+(ins.length>1?"s":"")+": "+ins.map(i=>i.name).join(", ")+". Octave and transpose apply."):"MIDI is on, but no MIDI keyboard is connected. Plug one in and it connects by itself.")}
 catch(err){say("MIDI access was not allowed. "+(err&&err.message||""))}}
/* ---- Practice play-along ---- */
const pa={on:false,i:0,wrong:0,firstOk:0,tgt:0,tries:0,t:null};
function paSeq(){return ALANKARS[st.alankar].seq}
function paRepeat(){if(!pa.on){say("Play along is off. Backslash then P starts it.");return}paPlayTarget()}
function paPlayTarget(){clearTimeout(pa.t);pa.t=setTimeout(()=>{if(pa.on)patPlay(pa.tgt,700)},300)}
function paNext(){const q=paSeq();if(pa.i>=q.length){const sc=pa.firstOk,n=q.length;pa.on=false;say("Finished. You got "+sc+" of "+n+" notes right the first time."+(sc===n?" Perfect.":" Backslash then P to try again."));return}
 pa.tgt=alanNote(q[pa.i]);pa.tries=0;paPlayTarget()}
function playAlong(){if(pa.on){pa.on=false;clearTimeout(pa.t);say("Play along stopped after "+pa.i+" notes. "+pa.firstOk+" right the first time.");return}
 if(st.perc||st.bank===17){say("Play along needs a melodic instrument. Choose a melodic bank first.");return}
 stopPat();pa.on=true;pa.i=0;pa.firstOk=0;
 say("Play along on. "+ALANKARS[st.alankar].n+" in raga "+RAGAS[st.raga].n+", "+paSeq().length+" notes. You will hear a note. Play the same note on your keys. Backslash then L repeats the note, Backslash then P stops.");
 clearTimeout(pa.t);pa.t=setTimeout(paNext,2600)}
function paCheck(n){if(!pa.on||pa.tgt===undefined)return;
 if(n%12===pa.tgt%12){if(pa.tries===0)pa.firstOk++;pa.i++;tick(1320);setTimeout(()=>{if(pa.on&&pa.i<paSeq().length)say("Right. "+pa.i+" of "+paSeq().length,true)},60);clearTimeout(pa.t);pa.t=setTimeout(paNext,900)}
 else{pa.tries++;sayF("Not that one. Listen again.");paPlayTarget()}}
/* ---- tabs ---- */

const SUBS={0:["Play","Kept recordings"]};
const subSt={0:0,1:0,3:0};
function subSet(m,i,quiet){if(!SUBS[m])return;subSt[m]=i;
 for(let j=0;j<SUBS[m].length;j++){const p=$('sub'+m+'-'+j);if(p)p.hidden=j!==i;const b=$('subt'+m+'-'+j);if(b){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1}}
 if(!quiet){const b=$('subt'+m+'-'+i);if(b)b.focus();say(SUBS[m][i]+" section.")}}
function subKey(d){const L=SUBS[st.mode];if(!L){say("This mode has one section only.");return}
 if(d>L.length){say("This mode has "+L.length+" sections. Alt Shift C moves between them.");return}
 subSet(st.mode,d-1)}
Object.keys(SUBS).forEach(m=>{const bar=$('subtabs'+m);if(!bar)return;
 SUBS[m].forEach((nm,j)=>{const b=document.createElement('button');b.id='subt'+m+'-'+j;b.setAttribute('role','tab');b.setAttribute('aria-controls','sub'+m+'-'+j);b.setAttribute('aria-selected',j===0?'true':'false');b.tabIndex=j===0?0:-1;b.textContent=nm;b.addEventListener('click',()=>subSet(+m,j));bar.appendChild(b)});
 bar.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const k=e.code;if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();e.stopPropagation();const L=SUBS[m].length;subSet(+m,(subSt[m]+(k==='ArrowRight'?1:L-1))%L)}})});
for(let d=1;d<=9;d++)FN["sub"+d]=((x)=>()=>subKey(x))(d);

const SK='kb.settings';
function saveSettings(){try{localStorage.setItem(SK,JSON.stringify({bank:st.bank,inst:st.inst,oct:st.oct,trans:st.trans,bpm:st.bpm,vol:st.vol,mode:st.mode,perc:st.perc,kit:st.kit,taal:st.taal,raga:st.raga}))}catch(e){}}
function loadSettings(){try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(!o||typeof o!=='object')return null;const n=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,Math.round(v))):d;
 st.bank=n(o.bank,0,NBANKS-1,0);st.inst=n(o.inst,0,CNT(st.bank)-1,0);st.oct=n(o.oct,-4,4,0);st.trans=n(o.trans,-12,12,0);st.bpm=Math.round(n(o.bpm,30,300,120)/5)*5;st.vol=n(o.vol,8,127,100);st.kit=n(o.kit,0,KITS.length-1,0);st.taal=n(o.taal,0,TAALS.length-1,0);st.raga=n(o.raga,0,RAGAS.length-1,0);st.perc=!!o.perc;
 return {mode:n(o.mode,0,2,0)}}catch(e){return null}}
window.addEventListener('beforeunload',e=>{if(rec.frames>=2000&&!rec.saved){e.preventDefault();e.returnValue=''}});

/* Swarlipi help lessons (Marathi audio), mirrored on the Learning-mode patterns */
const SWLESSONS=[["sw1","What swarlipi is"],["sw2","Typing the swaras"],["sw3","Taal and tempo"],["sw4","Swarlipi on every instrument"],["sw5","Preview and record"],["sw6","Saving and your saved compositions"]];
function swLessonLabel(){return "Swarlipi help, lesson "+(st2.swLesson+1)+" of "+SWLESSONS.length+", "+SWLESSONS[st2.swLesson][1]}
async function loadSwLesson(i){const f="lessons/"+SWLESSONS[i][0]+".mp3";if(!(f in lessonBufs)){try{const r=await fetch(f);lessonBufs[f]=r.ok?await ctx.decodeAudioData(await r.arrayBuffer()):null}catch(e){lessonBufs[f]=null}}}
function playSwLesson(){stopSwLesson(true);const i=st2.swLesson;const f="lessons/"+SWLESSONS[i][0]+".mp3";const b=lessonBufs[f];
 if(b===null){say(swLessonLabel()+". The audio is not available in this build.");return}
 if(!b){say(swLessonLabel()+". Loading.");st2.wantSwLesson=true;loadSwLesson(i).then(()=>{if(st2.wantSwLesson&&st2.swLesson===i)playSwLesson()});return}
 st2.wantSwLesson=false;lesT0=ctx.currentTime;lessonSrc=ctx.createBufferSource();lessonSrc.buffer=b;lessonSrc.connect(master);
 lessonSrc.onended=()=>{lessonSrc=null;say("Lesson finished. Alt Shift M plays it again, Alt Shift N for the next help lesson.")};
 lessonSrc.start();say(swLessonLabel()+". Playing. Alt Shift M stops.")}
function stopSwLesson(ann){if(lessonSrc){lessonSrc.onended=null;try{lessonSrc.stop()}catch(e){}lessonSrc=null;if(ann)say("Lesson stopped.")}st2.wantSwLesson=false}
/* Swarlipi mode: type notation, play and record in one action, save named compositions */
let swSeq=[],swOctNext=0,swPlaying=false,swRec=false,swTimer=null,swIdx=0,swDel=null;
const st2={swLesson:0,wantSwLesson:false};
const naming={on:false,buf:""};
const SWSEMI=[0,2,4,5,7,9,11],SWNAME=["sa","re","ga","ma","pa","dha","ni"];
function swComps(){try{return JSON.parse(localStorage.getItem("swarlipi.comps")||"[]")}catch(e){return[]}}
function swPut(c){try{localStorage.setItem("swarlipi.comps",JSON.stringify(c))}catch(e){say("Could not store the composition list.")}}
function swItemName(it){if(it.rest)return "rest";let n=SWNAME[it.d];if(it.alt)n=(it.alt<0?"komal ":"tivra ")+n;if(it.o<0)n="lower "+n;if(it.o>0)n="higher "+n;return n}
function swPlayItem(it,beatMs){
 if(it.rest)return;
 const beat=beatMs*0.9;
 if(st.perc){const n=35+(((it.d+it.o*7)%36)+36)%36;synth.noteOn(9,n,100);setTimeout(()=>synth.noteOff(9,n),Math.max(60,beat));return}
 if(st.bank===17){const idx=(((it.d+it.o*7)%39)+39)%39;TABLAK[idx][1].forEach(nm=>sample(nm,1,0));return}
 const n=48+12*st.oct+st.trans+SWSEMI[it.d]+it.alt+12*it.o;
 if(st.bank>=18){const cv=customOn(st.bank,n);if(cv)setTimeout(()=>customOff(cv),Math.max(80,beat));return}
 synth.noteOn(0,n,100);setTimeout(()=>synth.noteOff(0,n),Math.max(80,beat))}
function swTick(){
 if(!swPlaying)return;
 if(swIdx>=swSeq.length){swStop(true);return}
 swPlayItem(swSeq[swIdx],60000/st.bpm);swIdx++;
 swTimer=setTimeout(swTick,60000/st.bpm)}
function swStart(record){
 if(!swSeq.length){say("The notation is empty. Type notes with S R G M P D N first.");return}
 if(ctx&&ctx.state!=="running")ctx.resume();
 if(playSrc)togglePlay();
 if(rec.on){rec.on=false}
 swRec=!!record;
 if(swRec){resetTake();rec.on=true}
 swIdx=0;swPlaying=true;
 if(swRec)say("Playing and recording, "+swSeq.length+" beats at "+st.bpm+" beats per minute, on "+(st.perc?KITS[st.kit][1]:instName())+". Press Enter again to stop.");
 else say("Playing, "+swSeq.length+" beats at "+st.bpm+" beats per minute, on "+(st.perc?KITS[st.kit][1]:instName())+". Press Enter again to stop, or Control Enter to play and record.");
 swTick()}
function swStop(auto){
 if(swTimer){clearTimeout(swTimer);swTimer=null}
 swPlaying=false;allOff();
 rec.on=false;
 if(!swRec){say((auto?"Playback finished.":"Playback stopped.")+" Press Control Enter to play and record it, or keep editing the notation.");return}
 if(rec.frames<2000){say("Playback finished, but the recording is too short to save.");return}
 naming.on=true;naming.buf="";
 say((auto?"Playback finished":"Playback stopped")+" and recorded, "+recDur()+" seconds. Type a name for the recording, then Enter to save it as an MP3, or Escape to discard it.")}
function swNameSave(){
 const nm=naming.buf.trim()||("composition-"+Date.now());
 const list=swComps();
 const comp={name:nm,seq:swSeq.map(it=>({...it})),bank:st.bank,inst:st.inst,perc:st.perc,kit:st.kit,bpm:st.bpm,taal:st.taal};
 const ix=list.findIndex(c=>c.name===nm);if(ix>=0)list[ix]=comp;else list.push(comp);
 swPut(list);swDel=nm;naming.on=false;naming.buf="";
 say("Composition "+nm+" saved with "+swSeq.length+" notes. Preparing the MP3 now.");
 saveTake("mp3",nm)}
function swNameDiscard(){naming.on=false;naming.buf="";say("Recording discarded. The notation is still here, "+swSeq.length+" notes. Press Enter to play it again.")}
function swBrowse(d){
 const list=swComps();
 if(!list.length){say("No saved compositions yet.");return}
 let i=list.findIndex(c=>c.name===swDel);
 i=i<0?(d>0?0:list.length-1):(i+d+list.length)%list.length;
 const c=list[i];swDel=c.name;
 swSeq=c.seq.map(it=>({...it}));st.bank=c.bank;st.inst=c.inst;st.perc=c.perc;st.kit=c.kit;st.bpm=c.bpm;st.taal=c.taal;apply();showNow();
 say("Loaded "+c.name+", "+c.seq.length+" notes, on "+(c.perc?KITS[c.kit][1]:BANKS[c.bank]+" instrument "+(c.inst+1))+", "+c.bpm+" beats per minute. Press Enter to play and record, or Control Delete twice to delete it.")}
function swDelIdx(list){const i=list.findIndex(c=>c.name===swDel);return i<0?0:i}
function swDelete(){
 if(swDel===null){say("Open a saved composition with Backslash then Left bracket or Backslash then Right bracket first.");return}
 if(swDelete.armed!==swDel){swDelete.armed=swDel;say("Press Control Delete again to delete "+swDel+". Anything else cancels.");return}
 const list=swComps().filter(c=>c.name!==swDel);swPut(list);
 say("Deleted "+swDel+". "+(list.length?list.length+" compositions remain.":"No compositions remain."));
 swDelete.armed=null;swDel=null}
function namingKey(e,c){
 if(e.type==="keyup")return true;
 if(c==="Enter"){e.preventDefault();swNameSave();return true}
 if(c==="Escape"){e.preventDefault();swNameDiscard();return true}
 if(c==="Backspace"){e.preventDefault();naming.buf=naming.buf.slice(0,-1);say(naming.buf||"Name is empty");return true}
 if(c==="Space"){e.preventDefault();naming.buf+=" ";say("space");return true}
 const m=/^(Key[A-Z]|Digit[0-9])$/.exec(c);
 if(m){e.preventDefault();const ch=c.startsWith("Key")?c.slice(3).toLowerCase():c.slice(5);naming.buf+=ch;say(ch);return true}
 return true}
function swKey(e,c,down){
 if(!down)return true;
 if(c==="Enter"){e.preventDefault();if(swPlaying)swStop(false);else swStart(false);return true}
 if(c==="Escape"){if(swPlaying){e.preventDefault();swStop(false);return true}return false}
 if(c==="Space"){e.preventDefault();if(swSeq.length<512){swSeq.push({rest:true});say("rest, "+swSeq.length+" notes")}else say("Length limit reached, 512 notes");return true}
 if(c==="Backspace"){e.preventDefault();const it=swSeq.pop();say(it?("Removed "+swItemName(it)+". "+swSeq.length+" notes"):"The notation is empty");return true}
 if(c==="Comma"||c==="Period"){e.preventDefault();swOctNext=c==="Comma"?-1:1;say(c==="Comma"?"lower octave, next note":"higher octave, next note");return true}
 const m=/^Key([SRGMPDN])$/.exec(c);
 if(m){e.preventDefault();
  const d="SRGMPDN".indexOf(m[1]);
  const alt=e.shiftKey&&(m[1]==="S"||m[1]==="P")?0:(e.shiftKey?(m[1]==="M"?1:-1):0);
  if(e.shiftKey&&(m[1]==="S"||m[1]==="P")){say("sa and pa have no komal or tivra form");return true}
  if(swSeq.length>=512){say("Length limit reached, 512 notes");return true}
  const it={d,alt,o:swOctNext};swOctNext=0;swSeq.push(it);
  say(swItemName(it)+", "+swSeq.length+" notes");return true}
 return false}
function onKey(e,down){
 if(!st.ready&&down){return}
 if(down&&ctx&&ctx.state!=='running')ctx.resume();
 const c=e.code;
 if(!e.__syn&&down&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
  if(c==="Backquote"||c==="Backslash"){e.preventDefault();if(!e.repeat)say("The command keys changed. Now hold Alt and Shift together, then press one key. Alt Shift Slash opens the list of keys.");return}
  if(/^F\d{1,2}$/.test(c)){e.preventDefault();if(!e.repeat)say(OLDF[c]||"The F keys are not used anymore. Hold Alt and Shift, then press one key for commands.");return}
  if(st.ih&&ihPlain(e,c))return}
 if(st.ih&&!down&&!e.__syn)return;
 if(st.ih&&!e.__syn&&down&&e.altKey&&e.shiftKey){e.preventDefault();asRun(e,c);return}
 if(st.ih&&!e.__syn&&down&&(e.ctrlKey||e.metaKey)){e.preventDefault();say("Control combinations are not used. Hold Alt and Shift together, then press one key.");return}
 if(e.ctrlKey||e.altKey||e.metaKey){if(!down)return;
  if(e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();asRun(e,c);return}
  if(e.ctrlKey&&!e.altKey){e.preventDefault();if(!e.repeat)say(OLDCTRL[c]||"Control is not used for commands anymore. Hold Alt and Shift together, then press one key. Alt Shift Slash opens the list of keys.");return}
  return}

 if(c==="Space"){e.preventDefault();if(down&&!e.repeat){st.sustain=true;synth.controllerChange(0,64,127);synth.controllerChange(9,64,127)}else if(!down&&!st.sticky){st.sustain=false;synth.controllerChange(0,64,0);synth.controllerChange(9,64,0);for(const [n,v] of cvoices){customOff(v)}cvoices.clear()}return}
 if(!down){const h=held.get(c);if(h!==undefined){held.delete(c);if(h.cv){if(st.sustain&&!h.cv.one){cvoices.set(h.n,h.cv)}else customOff(h.cv)}else synth.noteOff(h.ch,h.n)}return}
 if(KEYIDX[c]!==undefined){e.preventDefault();if(e.repeat||held.has(c))return;const i=KEYIDX[c];
  if(st.mode===1){say("Practice mode plays by itself. Hold Alt and Shift and press Enter to start the singing practice. Alt Shift Q and E choose the exercise.");return}
  if(!st.perc&&st.bank===17){const e2=TABLAK[i]||TABLAK[0];e2[1].forEach(nm=>sample(nm,1,0));say(e2[0]);return}
  const n=noteFor(c);
  if(!st.perc&&st.bank>=18){const cv=customOn(st.bank,n);if(cv)held.set(c,{cv});return}
  const ch=st.perc?9:0;held.set(c,{ch,n});synth.noteOn(ch,n,100);return}
 if(e.repeat&&!/^Arrow|^Page/.test(c))return;
  let h=true;
 switch(c){
  case"ArrowLeft":st.oct=Math.max(-4,st.oct-1);apply();sayF("Octave "+(st.oct>=0?"plus ":"minus ")+Math.abs(st.oct));break;
  case"ArrowRight":st.oct=Math.min(4,st.oct+1);apply();sayF("Octave "+(st.oct>=0?"plus ":"minus ")+Math.abs(st.oct));break;
  case"ArrowUp":case"ArrowDown":{const d=c==="ArrowUp"?1:-1;
    if(st.perc){st.kit=(st.kit+d+KITS.length)%KITS.length}else{st.inst=(st.inst+d+CNT(st.bank))%CNT(st.bank)}
    apply();sayF(st.perc?KITS[st.kit][1]:("Instrument "+(st.inst+1)+", "+instName()));break}
  case"PageUp":case"PageDown":{const d=c==="PageDown"?1:-1;st.bank=(st.bank+d+NBANKS)%NBANKS;st.inst=0;st.perc=false;apply();sayF("Bank "+(st.bank+1)+" of "+NBANKS+", "+BANKS[st.bank]+". Instrument 1, "+instName());break}
  case"Escape":allOff();if(sing.on){sing.on=false;stopPat();if(st.playing)stopTaal();stopDrone();say("Singing practice stopped. All notes off.");break}if(pz.on){pz.on=false;say("All notes off")}else say("All notes off");break;
  case"Home":st.oct=0;st.trans=0;apply();sayF("Octave and transpose reset to zero");break;
  default:h=false}
 if(h)e.preventDefault();}
window.addEventListener('keydown',e=>onKey(e,true));
window.addEventListener('keyup',e=>onKey(e,false));
window.addEventListener('blur',()=>{if(st.ready){allOff();stopPat();stopDrone();stopLesson(false)}});
(function(){const ASK=c=>({code:c,__syn:true,ctrlKey:false,altKey:true,shiftKey:true,metaKey:false,repeat:false,preventDefault(){}});
 const fake=code=>({code,__syn:true,ctrlKey:false,altKey:false,metaKey:false,repeat:false,preventDefault(){}});
 const AB=(t,c,target)=>{const el=$(target);if(!el)return;const b=document.createElement('button');b.textContent=t;b.onclick=()=>onKey(ASK(c),true);el.appendChild(b)};
 const PB=(t,c,target)=>{const el=$(target);if(!el)return;const b=document.createElement('button');b.textContent=t;b.onclick=()=>onKey(fake(c),true);el.appendChild(b)};
 [["Next instrument","ArrowUp"],["Previous instrument","ArrowDown"],["Next bank","PageDown"],["Previous bank","PageUp"],["Octave down","ArrowLeft"],["Octave up","ArrowRight"],["All notes off","Escape"]].forEach(([t,c])=>PB(t,c,'ctlbtns'));
 [["Start or stop taal","KeyT"],["Previous taal","Comma"],["Next taal","Period"],["Tempo down","Minus"],["Tempo up","Equal"],["Percussion mode on or off","KeyD"],["Say status","KeyI"],["List of keys","Slash"],["Record start or stop","KeyR"],["Save recording as MP3","KeyS"],["Play recording or stop","KeyP"],["Save recording as WAV","KeyW"],["MIDI keyboard on or off","KeyU"],["Volume up","ArrowUp"],["Volume down","ArrowDown"],["Sticky sustain on or off","KeyV"],["Input help on or off","KeyX"],["Test my sound","Digit0"],["Pause or resume everything","Space"]].forEach(([t,c])=>AB(t,c,'ctlbtns'));
 PB("Reset octave and transpose","Home",'ctlbtns');
 [["Keep recording in this browser","KeyK"],["Previous kept recording","BracketLeft"],["Next kept recording","BracketRight"],["Delete kept recording","Delete"]].forEach(([t,c])=>AB(t,c,'recbtns'));
 const names=["C","C sharp","D","D sharp","E","F","F sharp","G","G sharp","A","A sharp","B","C high"];
 const nbb=$('notebtns');if(nbb)LOWER.slice(0,13).forEach((c,i)=>{const b=document.createElement('button');b.textContent=names[i];b.setAttribute('aria-label','Play '+names[i]);b.tabIndex=-1;b.onclick=()=>{onKey(fake(c),true);setTimeout(()=>onKey(fake(c),false),700)};$('notebtns').appendChild(b)});
 [["Start or stop singing practice","Enter"],["Next exercise","KeyE"],["Previous exercise","KeyQ"],["Next raga","KeyG"],["Previous raga","KeyF"],["Drone sa up","KeyY"],["Drone sa down","KeyH"],["Tanpura drone on or off","KeyO"],["Tempo trainer on or off","KeyZ"],["Previous taal","Comma"],["Next taal","Period"],["Harmonium on or off","KeyD"],["Tabla on or off","KeyT"],["Harmonium volume down","KeyJ"],["Harmonium volume up","KeyL"],["Tabla volume down","KeyB"],["Tabla volume up","KeyN"],["Tanpura volume down","Semicolon"],["Tanpura volume up","Quote"],["Microphone volume down","Digit4"],["Microphone volume up","Digit5"],["Change repeat count","Digit6"],["Record my singing with the backing, start or stop","KeyR"],["Play the recording back","KeyP"],["Save recording as MP3","KeyS"],["Save recording as WAV","KeyW"],["Keep recording in my list","KeyK"],["Previous kept recording","BracketLeft"],["Next kept recording","BracketRight"],["Delete kept recording","Delete"]].forEach(([t,c])=>AB(t,c,'pbtns1'));
 [["Play or stop lesson","KeyL"],["Next lesson","KeyN"],["Previous lesson","KeyB"],["Next series","KeyJ"],["Previous series","KeyF"]].forEach(([t,c])=>AB(t,c,'pbtns2'));
})();

window.__alan=()=>ALANKARS[st.alankar].seq;window.__drone=drone;window.__vmap=vmap;window.vclip=vclip;window.__voice=voice;window.__sing=sing;window.__mic=mic;window.__pv=pv;window.__st=st;window.__bufs=bufs;window.__GM=GM;window.__rec=rec;window.__collect=collectTake;window.__wavBlob=wavBlob;window.__mp3Blob=mp3Blob;window.__saveTake=saveTake;window.__saved=t=>say(t);window.__swLen=()=>swSeq.length;window.__swNaming=()=>naming.on;window.__swClear=()=>{swSeq=[]};
function pvToggle(key,name,id){pv[key]=!pv[key];const e=document.getElementById(id);if(e)e.checked=pv[key];
 applyTab();say(name+(pv[key]?' on.':' off.'))}
function pvVol(key,name,d,id){pv[key]=Math.max(0,Math.min(100,pv[key]+d));const e=document.getElementById(id);if(e)e.value=pv[key];
 if(key==='tanp'&&drone.g)drone.g.gain.setTargetAtTime(droneGain(),ctx.currentTime,0.05);
 if(key==='tab')applyTab();if(key==='mic'&&mic.g)mic.g.gain.value=pv.mic/100*1.5;
 say(name+' volume '+pv[key]+'.')}
function repsCycle(){const L=[0,1,2,4,8,16];pv.reps=L[(L.indexOf(pv.reps)+1)%L.length];const e=document.getElementById('f_reps');if(e)e.value=pv.reps;say(pv.reps?('Repeat '+pv.reps+' times.'):'Repeat endlessly.')}
function bindForm(){const f=id=>document.getElementById(id);if(!f('pf'))return;
 const fill=(el,arr,cur)=>{el.innerHTML='';arr.forEach((t,i)=>{const o=document.createElement('option');o.value=i;o.textContent=t;el.appendChild(o)});el.value=cur};
 fill(f('f_raga'),RAGAS.map(r=>r.n),st.raga);fill(f('f_ex'),EXS.map(x=>x.n),st.ex);fill(f('f_taal'),TAALS.map(t=>t.n),st.taal);
 fill(f('f_sa'),[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>NN[(48+i)%12]),st.droneSa);
 f('f_tempo').value=st.bpm;f('f_tempo_v').textContent=st.bpm;f('f_acc').value=st.droneAcc;
 f('f_vmic').value=pv.mic;f('f_vtanp').value=pv.tanp;f('f_vharm').value=pv.harm;f('f_vtab').value=pv.tab;f('f_reps').value=pv.reps;
 const run=()=>f('playbtn').textContent=sing.on?'Stop singing practice':'Start singing practice';
 const restart=()=>{if(sing.on){singToggle();singToggle()}};
 f('f_raga').onchange=e=>{st.raga=+e.target.value;showNow();say('Raga '+RAGAS[st.raga].n+'.');restart()};
 f('f_ex').onchange=e=>{st.ex=+e.target.value;say('Exercise '+EXS[st.ex].n+'.');restart()};
 f('f_taal').onchange=e=>{st.taal=+e.target.value;step=0;showNow();say('Taal '+TAALS[st.taal].n+'.');if(sing.on){stopTaal();startTaal()}};
 f('f_tempo').oninput=e=>{if(TAALS[st.taal].loop){say('This taal is a real recording. The tempo cannot be changed.');e.target.value=st.bpm;return}st.bpm=+e.target.value;f('f_tempo_v').textContent=st.bpm;showNow();say('Tempo '+st.bpm+' beats per minute.')};
 f('f_sa').onchange=e=>{st.droneSa=+e.target.value;say('Sa is '+NN[(48+st.droneSa)%12]+'.');if(drone.g)startDrone()};
 f('f_acc').onchange=e=>{st.droneAcc=+e.target.value;say('Tanpura companion '+(st.droneAcc===7?'Pa':st.droneAcc===4?'Ma':'only Sa')+'.');if(drone.g)startDrone()};
 f('f_vtanp').oninput=e=>{pv.tanp=+e.target.value;if(drone.g)drone.g.gain.setTargetAtTime(droneGain(),ctx.currentTime,0.05);say('Tanpura volume '+pv.tanp+'.')};
 f('f_vmic').oninput=e=>{pv.mic=+e.target.value;if(mic.g)mic.g.gain.value=pv.mic/100*1.5;say('Microphone volume '+pv.mic+'.')};
 f('f_vharm').oninput=e=>{pv.harm=+e.target.value;say('Harmonium volume '+pv.harm+'.')};
 f('f_vtab').oninput=e=>{pv.tab=+e.target.value;applyTab();say('Tabla volume '+pv.tab+'.')};
 f('f_reps').onchange=e=>{pv.reps=+e.target.value;say(pv.reps?('Repeat '+pv.reps+' times.'):'Repeat endlessly.')};
 f('playbtn').onclick=()=>{singToggle();run()};
 const mk=(id,label,key)=>{const d=document.createElement('div');d.innerHTML='<label><input type="checkbox" id="'+id+'" checked> '+label+' on</label>';f('pf').insertBefore(d,f('playbtn').parentNode);f(id).onchange=e=>{pv[key]=e.target.checked;if(key==='tanpOn'&&drone.g)drone.g.gain.setTargetAtTime(droneGain(),ctx.currentTime,0.05);applyTab();say(label+(e.target.checked?' on.':' off.'))}};
 mk('f_ontanp','Tanpura','tanpOn');mk('f_onharm','Harmonium','harmOn');mk('f_ontab','Tabla','tabOn');
 window.__syncForm=()=>{f('f_raga').value=st.raga;f('f_ex').value=st.ex;f('f_taal').value=st.taal;f('f_sa').value=st.droneSa;f('f_tempo').value=st.bpm;f('f_tempo_v').textContent=st.bpm;run()};
 {const _e=exGo,_r=ragaNav,_s=saNav,_t=taalNav;taalNav=function(d){_t(d);window.__syncForm()};exGo=function(d){_e(d);window.__syncForm()};ragaNav=function(d){_r(d);window.__syncForm()};saNav=function(d){_s(d);window.__syncForm()}}
 setInterval(run,500)}

async function init(){
 try{
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  await ctx.audioWorklet.addModule('spessasynth_processor.min.js');
  master=ctx.createGain();master.gain.value=1;master.connect(ctx.destination);voiceOut=ctx.createGain();voiceOut.gain.value=1;voiceOut.connect(ctx.destination);
  synth=new Spessa.WorkletSynthesizer(ctx);synth.connect(master);
  const p0=await (await fetch('GeneralUser-GS.sf2.part00')).arrayBuffer();
  const p1=await (await fetch('GeneralUser-GS.sf2.part01')).arrayBuffer();
  const buf=new Uint8Array(p0.byteLength+p1.byteLength);buf.set(new Uint8Array(p0),0);buf.set(new Uint8Array(p1),p0.byteLength);
  await synth.soundBankManager.addSoundBank(buf.buffer,'main');
  try{const b2=await (await fetch('Bansuri-Raw.sf2')).arrayBuffer();await synth.soundBankManager.addSoundBank(b2,'bansuri',100)}catch(e){console.log('bansuri load error',e.message)}
  await loadTabla();await synth.isReady;if(PAGE===1){loadCustom(19);loadTanp(tanpFile());bindForm()}
  synth.midiChannels[14]&&synth.midiChannels[14].setDrums(true);synth.midiChannels[9].setDrums(true);
  st.ready=true;window.__synth=synth;window.__ctx=ctx;
  synth.controllerChange(14,7,100);synth.programChange(14,0);const rs=loadSettings();st.mode=PAGE;apply();st.loaded=true;
  const tap=ctx.createScriptProcessor(4096,2,2);tap.onaudioprocess=ev=>{if(rec.on){const a=ev.inputBuffer;rec.chunks.push([new Float32Array(a.getChannelData(0)),new Float32Array(a.getChannelData(1))]);rec.frames+=a.length}};
  master.connect(tap);tap.connect(ctx.destination);tapNode=tap;
  setInterval(()=>{if(rec.on&&recDur()>=1200){rec.on=false;say("Recording stopped automatically at 20 minutes. Alt Shift S saves it as an MP3.")}},2000);
  st.mode=PAGE;
  if(ctx.state!=='running')ctx.resume();
  $('status').focus();vpreload(['mode.live','mode.practice','mode.learning','mode.home','mode.keys','w.octave','w.transpose','w.volume','w.tempo']);setTimeout(()=>{say("Musical Keyboard, "+MODES[PAGE]+" page. "+(PAGE===0?describe()+". ":"")+pageExtra()+(rs?" Restored your settings.":"")+" Alt Shift Slash opens the list of keys, Alt Shift Backspace goes Home.");const h=$("ph"+PAGE);if(h)h.focus()},1100);
  try{[72,76,79].forEach((n,i)=>{setTimeout(()=>{synth.noteOn(0,n,90);setTimeout(()=>synth.noteOff(0,n),i===2?700:220)},i*170)})}catch(e){}
 }catch(err){$('status').textContent='Error: '+err.message;$('alert').textContent='Error loading sounds: '+err.message}
}
init();
})();
