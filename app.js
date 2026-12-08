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
const st={bank:0,inst:0,oct:0,trans:0,perc:false,kit:0,vol:100,bpm:120,taal:0,playing:false,speech:false,sustain:false,ready:false,help:false,mode:0,raga:0,alankar:0,alanPlay:false,patMode:0,trainer:false,droneSa:0,droneAcc:7,lesson:0,series:0,wantLesson:false};
const sayF=t=>say(t,1);
let ctx,synth,speechOk=('speechSynthesis' in window);
function say(t,fast){const s=fast?$('alert'):$('status');s.textContent='';setTimeout(()=>{s.textContent=t},30);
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
let master=null;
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
async function saveTake(kind,name){if(rec.frames<2000){say("Nothing to save. Press Backtick then R to record first.");return}
 say("Preparing "+(kind==="mp3"?"MP3":"WAV")+" file. Please wait.");
 try{const [L,R]=collectTake();const blob=kind==="mp3"?await mp3Blob(L,R):wavBlob(L,R);rec.saved=true;
  const d=new Date(),pd=n=>String(n).padStart(2,"0");
  const fname=name?(String(name).replace(/[^\w .-]+/g,"").trim()||"recording")+"."+(kind==="mp3"?"mp3":"wav"):"recording-"+d.getFullYear()+pd(d.getMonth()+1)+pd(d.getDate())+"-"+pd(d.getHours())+pd(d.getMinutes())+pd(d.getSeconds())+"."+(kind==="mp3"?"mp3":"wav");
  if(window.DLSave){const s2=await b64(blob);window.DLSave.begin(fname,Math.round(blob.size/1024)+" KB");
   for(let i=0;i<s2.length;i+=262144)window.DLSave.chunk(s2.slice(i,i+262144));window.DLSave.finish()}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
   say("Saving "+fname+" ("+Math.round(blob.size/1024)+" KB). On Windows it is stored in the Downloads folder, in Musical Keyboard. In a browser it is downloaded or the browser asks where to save.")}
 }catch(err){say("Save failed: "+err.message)}}
let playSrc=null;
function togglePlay(){if(playSrc){playSrc.onended=null;try{playSrc.stop()}catch(e){}playSrc=null;say("Playback stopped");return}
 if(rec.frames<2000){say("Nothing to play. Press Backtick then R to record first.");return}
 const [L,R]=collectTake();const b=ctx.createBuffer(2,Math.max(1,L.length),ctx.sampleRate);b.getChannelData(0).set(L);b.getChannelData(1).set(R);
 playSrc=ctx.createBufferSource();playSrc.buffer=b;playSrc.connect(master);playSrc.onended=()=>{playSrc=null;say("Playback finished")};
 playSrc.start();say("Playing the recording, "+recDur()+" seconds. Control P stops.")}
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
  const g=ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(S.gain,ctx.currentTime,0.03);src.connect(g);g.connect(master);src.start();return{g,src,one:false}}
 const [rt,f2]=sampRoot(b,n),buf2=S.buffers[f2];if(!buf2)return null;
 const src2=ctx.createBufferSource();src2.buffer=buf2;src2.playbackRate.value=Math.pow(2,(n-rt)/12);
 const g2=ctx.createGain();g2.gain.value=S.gain;src2.connect(g2);g2.connect(master);src2.start();return{g:g2,src:src2,one:true}}
function customOff(v){const t=ctx.currentTime;v.g.gain.setTargetAtTime(0,t,0.07);try{v.src.stop(t+0.5)}catch(e){}}
const cvoices=new Map();
function customAllOff(){for(const [n,v] of cvoices)customOff(v);cvoices.clear()}
// v1.4: modes, ragas, alankars, tanpura drone, lesson series (25 series, 108 lessons)
const MODES=["Live","Practice","Learning","Swarlipi","Keys table"];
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
function patPlay(n,dur){if(st.bank>=18){const cv=customOn(st.bank,n);if(cv)setTimeout(()=>customOff(cv),dur)}
 else{synth.noteOn(0,n,100);setTimeout(()=>synth.noteOff(0,n),dur)}}
function aroSeq(){const L=alanScale().length;const q=[];for(let i=0;i<L;i++)q.push(i);for(let i=L-2;i>0;i--)q.push(i);return q}
function patTick(){
 if(!st.patMode)return;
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
function startPat(m){if(st.perc||st.bank===17){say("This practice needs a melodic instrument. Choose a melodic bank first.");return}
 stopPat();st.patMode=m;patStep=0;
 if(m===1)say(ALANKARS[st.alankar].n+", playing at "+st.bpm+" beats per minute. Backslash then G stops.");
 if(m===2)say("Aroh avaroh loop on, raga "+RAGAS[st.raga].n+", at "+st.bpm+" beats per minute. Backslash then O stops.");
 if(m===3){if(!drone.g){startDrone()}say("Swar sadhana on. The app holds sa, pa, ma and high sa as long tones. Sing with each tone. Backslash then K stops.")}
 if(m===4)say("Call and response on. The app plays a short phrase, then stays silent so you can repeat it. Backslash then F stops.");
 patTimer=setTimeout(patTick,250)}
function stopPat(){st.patMode=0;if(patTimer){clearTimeout(patTimer);patTimer=null}}
function startAlan(){startPat(1)}
function stopAlan(){if(st.patMode===1)stopPat();st.alanPlay=false}
const drone={g:null,t:null,i:0};
function startDrone(){stopDrone();const g=ctx.createGain();g.gain.value=0.16;const f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=1100;f.connect(g);g.connect(master);drone.g=g;drone.i=0;
 const saMidi=48+st.droneSa;
 const seq=st.droneAcc===7?[7,-12,-12,0]:st.droneAcc===4?[5,-12,-12,0]:[-12,-12,0,0];
 const pluck=()=>{if(!drone.g)return;const m=saMidi+seq[drone.i%seq.length];drone.i++;const fr=440*Math.pow(2,(m-69)/12);const t=ctx.currentTime;
  [0,4].forEach(det=>{const o=ctx.createOscillator();o.type="sawtooth";o.frequency.value=fr;o.detune.value=det-2;
   const og=ctx.createGain();og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(0.5,t+0.015);og.gain.exponentialRampToValueAtTime(0.0008,t+2.4);
   o.connect(og);og.connect(f);o.start(t);o.stop(t+2.5)})};
 pluck();drone.t=setInterval(pluck,1350)}
function stopDrone(){if(drone.t){clearInterval(drone.t);drone.t=null}if(drone.g){const g=drone.g;drone.g=null;g.gain.setTargetAtTime(0,ctx.currentTime,0.15);setTimeout(()=>{try{g.disconnect()}catch(e){}},900)}}
function droneInfo(){return "Tanpura drone. Sa is "+NN[(48+st.droneSa)%12]+". Companion: "+(st.droneAcc===7?"pa":st.droneAcc===4?"ma":"none, only sa")}
const lessonBufs={};let lessonSrc=null;
async function loadLesson(i){const f="lessons/"+curLessons()[i][0]+".mp3";if(!lessonBufs[f]){try{const r=await fetch(f);if(r.ok)lessonBufs[f]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){}}}
function playLesson(){stopLesson(true);const i=st.lesson;const f="lessons/"+curLessons()[i][0]+".mp3";const b=lessonBufs[f];
 if(!b){say(lessonLabel()+". Loading.");st.wantLesson=true;loadLesson(i).then(()=>{if(st.wantLesson&&st.lesson===i)playLesson()});return}
 st.wantLesson=false;lessonSrc=ctx.createBufferSource();lessonSrc.buffer=b;lessonSrc.connect(master);
 lessonSrc.onended=()=>{lessonSrc=null;say("Lesson finished. Control M plays it again, Backslash then N for the next lesson, Backslash then J for the next series.")};
 lessonSrc.start();say(lessonLabel()+". Playing. Control M stops.")}
function stopLesson(ann){if(lessonSrc){lessonSrc.onended=null;try{lessonSrc.stop()}catch(e){}lessonSrc=null;if(ann)say("Lesson stopped.")}st.wantLesson=false}
function setMode(m,quiet){st.mode=m;if(m!==1&&pa.on){pa.on=false;clearTimeout(pa.t)}if(m!==1){stopPat();stopDrone()}if(m!==2)stopLesson(false);if(m!==3)stopSwLesson(false);
 const extra=m===4?"Keys table. Use your screen reader to read it. Backtick then O returns to playing.":m===1?("Raga "+RAGAS[st.raga].n+". Backslash then R next raga, Control A next alankar, Backslash then D drone."):m===2?(lessonLabel()+". Control M plays it."):m===3?("Type your notation: S R G M P D N for notes, Shift for komal or tivra, comma for lower octave, period for higher octave, space for a rest, Backspace to erase. Enter plays a preview. Control Enter plays and records. Control M plays the Swarlipi help lessons. Backtick then Minus and Backtick then Equals set the tempo, Backtick then P switches to drums."):"Free playing.";
 for(let k=0;k<5;k++){const p=$('panel'+k);if(!p)break;p.hidden=k!==m;const tb=$('tab'+k);if(tb){tb.setAttribute('aria-selected',k===m?'true':'false');tb.tabIndex=k===m?0:-1}}
 if(!quiet)say(MODES[m]==="Keys table"?extra:(MODES[m]+" mode. "+extra));showNow();if(!quiet){const sk=$('sink');if(sk)sk.focus()}}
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
function sample(n,g,when){const b=bufs[n];if(!b)return false;const s=ctx.createBufferSource();s.buffer=b;const gn=ctx.createGain();gn.gain.value=g;s.connect(gn);gn.connect(master);s.start(when);return true}
function playStep(delay){const t=TAALS[st.taal];const toks=t.p.split(" ");const tok=toks[step%toks.length];
 if(tok!=="."){const when=ctx.currentTime+Math.max(0,delay)/1000;for(const ch of tok){
  if(SMP[ch]&&bufs[SMP[ch][0][0]]){SMP[ch].forEach(([n,g])=>sample(n,g*0.9,when))}
  else (STR[ch]||[]).forEach(([n,v])=>{setTimeout(()=>{synth.noteOn(14,n,v);setTimeout(()=>synth.noteOff(14,n),120)},Math.max(0,delay))})}}
 step=(step+1)%toks.length}
function tick(){const now=performance.now();while(st.playing&&now+70>=nextT){playStep(nextT-now);nextT+=stepMs();if(nextT<now-500)nextT=now}}
const loopBufs={};let loopSrc=null;
async function loadLoop(f){if(!loopBufs[f]){try{const r=await fetch(f);loopBufs[f]=await ctx.decodeAudioData(await r.arrayBuffer())}catch(e){console.log("loop load error",e.message)}}}
function startLoop(f){const b=loopBufs[f];if(!b){say("Loading the recording. It starts in a moment.");loadLoop(f).then(()=>{if(st.playing&&TAALS[st.taal].loop===f)startLoop(f)});return}
 stopLoop();loopSrc=ctx.createBufferSource();loopSrc.buffer=b;loopSrc.loop=true;loopSrc.connect(master);loopSrc.start()}
function stopLoop(){if(loopSrc){try{loopSrc.stop()}catch(e){}loopSrc=null}}
function startTaal(){const t=TAALS[st.taal];if(t.loop){startLoop(t.loop);st.playing=true;return}st.playing=true;step=0;nextT=performance.now()+80;if(!timer)timer=setInterval(tick,8);}
function stopTaal(){st.playing=false;stopLoop();if(timer){clearInterval(timer);timer=null}}
function taalInfo(){const t=TAALS[st.taal];if(t.loop)return t.n+", a real tabla recording by Rishi Verma at its own fixed tempo, looped. The tempo keys do not change it";return "Taal "+t.n+", "+t.b+" beats, "+st.bpm+" beats per minute"}

const GL={KeyH:["F1","Open or close the keys table"],KeyO:["^KeyL","Next mode: Live, Practice, Learning, Swarlipi. Shift+O goes to the previous mode"],Minus:["F2","Tempo down by 5"],Equal:["F3","Tempo up by 5"],Comma:["F5","Previous taal"],Period:["F6","Next taal"],KeyP:["F7","Percussion mode on or off"],KeyR:["F11","Start or stop recording. Records everything you play"],KeyS:["F12","Say the current status"],KeyW:["^KeyE","Save the recording as a WAV file"],
KeyI:["fn:toggleIH","Input help on or off: every key tells you what it does without doing it"],Digit0:["fn:testSound","Test my sound: plays a short scale and says that sound is working"],Space:["fn:toggleSticky","Sticky sustain pedal on or off"],KeyK:["fn:keepTake","Keep the recording in this browser. You are asked for a name"],BracketLeft:["fn:takePrev","Previous kept recording. It loads, then Control P plays it"],BracketRight:["fn:takeNext","Next kept recording"],Delete:["fn:takeDel","Delete the loaded kept recording. Press twice to confirm"],KeyD:["fn:toggleMidi","MIDI keyboard on or off (Chrome and Edge)"]};
for(let d=1;d<=8;d++)GL["Digit"+d]=["^Digit"+d,"Choose instrument "+d+" in the current bank"];
const ML={KeyR:["^KeyR","Practice: next raga"],KeyT:["^KeyT","Practice: previous raga"],KeyG:["^KeyG","Practice: start or stop the alankar"],KeyO:["^KeyO","Practice: aroh avaroh loop on or off"],KeyK:["^KeyK","Practice: swar sadhana on or off"],KeyF:["^KeyF","Practice: call and response on or off"],KeyD:["^KeyD","Practice: tanpura drone on or off"],KeyH:["^KeyH","Practice: drone sa note down"],KeyU:["^KeyU","Practice: drone companion note"],KeyN:["^KeyN","Learning or Swarlipi: next lesson"],KeyJ:["^KeyJ","Learning: next series. Shift+J goes to the previous series"],
KeyP:["fn:paOn","Practice: play along on or off. The app plays each note of the alankar, you play it back, and you get a score"],KeyL:["fn:paRep","Practice: play along, hear the target note again"]};
for(let d=1;d<=9;d++)ML["Digit"+d]=["fn:sub"+d,"Open section "+d+" of the current mode"];
const KN=c=>c.replace(/^Key|^Digit/,'').replace("Minus","Minus").replace("Equal","Equals").replace("BracketLeft","Left bracket").replace("BracketRight","Right bracket").replace(/^Arrow(.*)$/,"$1 arrow").replace("Comma","Comma").replace("Semicolon","Semicolon");
function GLROWS(){return Object.keys(GL).map(c=>["Backtick then "+KN(c==="Space"?"Space":c),GL[c][1]])}
function MLROWS(){return Object.keys(ML).map(c=>["Backslash then "+KN(c),ML[c][1]])}
const leader={k:null,t:null};
function leaderArm(k){leader.k=k;clearTimeout(leader.t);leader.t=setTimeout(()=>{if(leader.k){leader.k=null;say("Command cancelled")}},4000)}
function leaderEnd(){leader.k=null;clearTimeout(leader.t)}
function tick(f){try{if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=0.06;o.connect(g);g.connect(ctx.destination);o.start();g.gain.setTargetAtTime(0,ctx.currentTime+0.04,0.02);o.stop(ctx.currentTime+0.14)}catch(e){}}
/* ---- Self-voicing engine (Marathi clips), latest-wins ---- */
const voice={on:true,buf:{},cur:null,pend:null,miss:0};
function stopVoice(){if(voice.cur){const c=voice.cur;voice.cur=null;try{c.onended=null;c.stop()}catch(e){}}}
async function vclip(id){const c=voice.buf[id];if(c!==undefined)return c;
 voice.buf[id]=null;
 try{const r=await fetch('clips/'+id+'.mp3');if(!r.ok)throw 0;const b=await ctx.decodeAudioData(await r.arrayBuffer());voice.buf[id]=b;return b}
 catch(e){voice.buf[id]=false;voice.miss++;return false}}
function vplayBuf(b){return new Promise(res=>{const src=ctx.createBufferSource();src.buffer=b;src.connect(master);voice.cur=src;
 src.onended=()=>{if(voice.cur===src)voice.cur=null;res(true)};try{src.start()}catch(e){res(false)}})}
async function vseq(ids){const my=voice.pend=ids;stopVoice();
 for(const id of ids){if(voice.pend!==my)return;
  const b=await vclip(id);if(voice.pend!==my)return;
  if(b)await vplayBuf(b);if(voice.pend!==my)return}}
/* sayV: announce with clips plus the same live-region text; TTS fallback when a clip is missing; never silent. */
function sayV(ids,t,fast){say(t,fast);
 if(!st.voice||!ids||!ids.length)return;
 if(ids.some(id=>voice.buf[id]===false)){if(speechOk){speechSynthesis.cancel();try{speechSynthesis.speak(new SpeechSynthesisUtterance(t))}catch(e){}}return}
 vseq(ids)}
/* number -> clip ids */
function vnum(n){const out=[];if(n<0){out.push('w.minus');n=-n}
 if(n>=100){out.push('n.'+(Math.floor(n/100)*100));n%=100;if(n===0)return out}
 out.push('n.'+n);return out}
function vpreload(ids){ids.forEach(id=>{vclip(id)})}
const FN={testSound:()=>testSound(),toggleSticky:()=>toggleSticky(),toggleIH:()=>toggleIH(),keepTake:()=>keepTake(),takePrev:()=>takeBrowse(-1),takeNext:()=>takeBrowse(1),takeDel:()=>takeDel(),toggleMidi:()=>toggleMidi(),paOn:()=>playAlong(),paRep:()=>paRepeat()};
function leaderRun(k,e){const c=e.code;const T=k==="Backquote"?GL:ML;const x=T[c];
 if(!x){say("No command on that key. "+(k==="Backquote"?"Backtick":"Backslash")+" then Escape cancels. Backtick then H opens the keys table.");return}
 if(st.ih&&!(k==="Backquote"&&c==="KeyI")){say(x[1]+".");return}
 const a=x[0];if(a.startsWith("fn:")){if(k==='Backslash'&&a.indexOf('pa')===3&&st.mode!==1){say('That works in Practice mode. Press Backtick then O to switch modes.');return}FN[a.slice(3)]();return}
 if(k==="Backquote"&&c==="KeyO"&&e.shiftKey){setMode((st.mode+4)%5);return}
 onKey({code:a.replace("^",""),__syn:true,ctrlKey:a[0]==="^",altKey:false,metaKey:false,shiftKey:!!e.shiftKey,repeat:false,__syn:true,preventDefault(){}},true)}
function testSound(){if(!st.ready)return;allOff();[60,62,64,65,67,69,71,72].forEach((n,i)=>{setTimeout(()=>{synth.noteOn(14,n,90);setTimeout(()=>synth.noteOff(14,n),180)},i*140)});setTimeout(()=>say("Sound is working."),8*140+250)}
function toggleSticky(){st.sticky=!st.sticky;if(st.sticky){synth.controllerChange(0,64,127);synth.controllerChange(9,64,127);st.sustain=true;say("Sticky sustain on. The pedal stays down. Backtick then Space turns it off.")}else{st.sustain=false;synth.controllerChange(0,64,0);synth.controllerChange(9,64,0);for(const [n,v] of cvoices){customOff(v)}cvoices.clear();say("Sticky sustain off.")}}
function toggleIH(){st.ih=!st.ih;if(st.ih)allOff();say(st.ih?"Input help on. Press any key to hear what it does. It will not do it. Backtick then I leaves input help.":"Input help off. Keys work normally.")}
const PL={F4:"Start or stop the taal",F8:"Previous drum kit",F9:"Next drum kit",F10:"Self-voicing on or off",F1:"Not used. Use Backtick then H for the keys table",F2:"Not used. Use Backtick then Minus for tempo down",F3:"Not used. Use Backtick then Equals for tempo up",F5:"Not used. Use Backtick then Comma for the previous taal",F6:"Not used. Use Backtick then Period for the next taal",F7:"Not used. Use Backtick then P for percussion",F11:"Not used. Use Backtick then R to record",F12:"Not used. Use Backtick then S for status",ArrowLeft:"Octave down",ArrowRight:"Octave up",ArrowUp:"Next instrument, or next kit in percussion mode",ArrowDown:"Previous instrument, or previous kit in percussion mode",PageUp:"Previous bank",PageDown:"Next bank",Escape:"All notes off",Space:"Sustain pedal while held. In Swarlipi mode, adds a rest",Home:"Reset octave and transpose to zero",Enter:"Swarlipi mode: play a preview of the notation",Backspace:"Swarlipi mode: delete the last note",Comma:"Swarlipi mode: next note in the lower octave. Otherwise a note key",Period:"Swarlipi mode: next note in the higher octave. Otherwise a note key",Backquote:"Command key. Press it, then one more key",Backslash:"Mode command key. Press it, then one more key"};
function ihPlain(e,c){if(c==="Tab"||/^(Shift|Control|Alt|Meta|CapsLock|NumLock|Insert)/.test(c))return false;
 let t=PL[c];if(KEYIDX[c]!==undefined&&!(st.mode===3&&/^Key[SRGMPDN]$/.test(c))){const i=KEYIDX[c];t=st.perc?("Plays a drum or percussion sound"):st.bank===17?("Plays tabla stroke "+(TABLAK[i]||TABLAK[0])[0]):("Plays note "+NN[i%12]+(i>=12?", higher octave":""))}
 else if(st.mode===3&&/^Key[SRGMPDN]$/.test(c))t="Swarlipi mode: types the swara "+["sa","re","ga","ma","pa","dha","ni"]["SRGMPDN".indexOf(c[3])]+". Shift makes it komal or tivra";
 e.preventDefault();say(t?t+".":"This key does nothing in the app.");return true}

/* ---- kept recordings (IndexedDB) ---- */
const tk={list:[],i:-1,armed:0};
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('kb-takes',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('m',{keyPath:'id'});d.createObjectStore('d',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
const idbReq=q=>new Promise((res,rej)=>{q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
async function tkRefresh(){const d=await idb();tk.list=(await idbReq(d.transaction('m').objectStore('m').getAll())).sort((a,b)=>a.id-b.id);d.close()}
async function keepTake(){try{
 if(rec.frames<2000){say("Nothing to keep. Press Backtick then R to record first.");return}
 if(rec.on){say("Stop the recording first.");return}
 if(recDur()>600){say("This recording is longer than 10 minutes. Save it as an MP3 instead, Backtick then M.");return}
 let name=null;try{name=window.prompt("Name for this recording","Recording")}catch(e){}
 if(name===null&&typeof window.prompt==='function'){say("Keep cancelled.");return}
 name=(name||"").replace(/[^\w .-]+/g,"").trim()||("Recording "+new Date().toLocaleString());
 const [L,R]=collectTake();const q=a=>{const o=new Int16Array(a.length);for(let i=0;i<a.length;i++){const v=Math.max(-1,Math.min(1,a[i]));o[i]=v<0?v*32768:v*32767}return o};
 const id=Date.now();const d=await idb();const tx=d.transaction(['m','d'],'readwrite');
 tx.objectStore('m').put({id,name,dur:recDur(),sr:ctx.sampleRate,date:new Date().toISOString()});tx.objectStore('d').put({id,L:q(L),R:q(R)});
 await new Promise((res,rej)=>{tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)});d.close();rec.saved=true;
 await tkRefresh();tk.i=tk.list.findIndex(x=>x.id===id);say("Kept "+name+", "+recDur()+" seconds, in this browser. "+tk.list.length+" kept. Backtick then open or close bracket browses them.")}catch(err){say("Could not keep the recording: "+(err&&err.message||err))}}
async function takeBrowse(dir){try{await tkRefresh();if(!tk.list.length){say("No kept recordings yet. Backtick then K keeps the current one.");return}
 tk.i=tk.i<0?(dir>0?0:tk.list.length-1):(tk.i+dir+tk.list.length)%tk.list.length;const m=tk.list[tk.i];const d=await idb();const x=await idbReq(d.transaction('d').objectStore('d').get(m.id));d.close();
 const f=a=>{const o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]/32768;return o};
 if(playSrc)togglePlay();rec.on=false;rec.chunks=[[f(x.L),f(x.R)]];rec.frames=x.L.length;rec.saved=true;tk.armed=0;
 say("Kept recording "+(tk.i+1)+" of "+tk.list.length+", "+m.name+", "+m.dur+" seconds, loaded. Control P plays it, Control S saves it as an MP3.")}catch(err){say("Could not open kept recordings: "+(err&&err.message||err))}}
async function takeDel(){try{await tkRefresh();if(tk.i<0||!tk.list[tk.i]){say("No kept recording is loaded. Use Backtick then a bracket key to open one.");return}
 const m=tk.list[tk.i];if(tk.armed!==m.id){tk.armed=m.id;say("Press Backtick then Delete again to delete "+m.name+". Anything else cancels.");return}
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
$('tablist').addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const k=e.code;if(k==='ArrowLeft'||k==='ArrowRight'||k==='Home'||k==='End'){e.preventDefault();e.stopPropagation();let m=st.mode;if(k==='Home')m=0;else if(k==='End')m=4;else m=(st.mode+(k==='ArrowRight'?1:4))%5;setMode(m);const tb=$('tab'+m);if(tb)tb.focus()}});
for(let k=0;k<5;k++){const tb=$('tab'+k);if(tb)tb.addEventListener('click',()=>setMode(k))}
const SUBS={0:["Play","Kept recordings"],1:["Exercises","Tanpura drone"],3:["Editor","Saved compositions","Help lessons"]};
const subSt={0:0,1:0,3:0};
function subSet(m,i,quiet){if(!SUBS[m])return;subSt[m]=i;
 for(let j=0;j<SUBS[m].length;j++){const p=$('sub'+m+'-'+j);if(p)p.hidden=j!==i;const b=$('subt'+m+'-'+j);if(b){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1}}
 if(!quiet){const b=$('subt'+m+'-'+i);if(b)b.focus();say(SUBS[m][i]+" section.")}}
function subKey(d){const L=SUBS[st.mode];if(!L){say("This mode has one section only.");return}
 if(d>L.length){say("This mode has "+L.length+" sections. Backslash then 1 to "+L.length+" opens one.");return}
 subSet(st.mode,d-1)}
Object.keys(SUBS).forEach(m=>{const bar=$('subtabs'+m);if(!bar)return;
 SUBS[m].forEach((nm,j)=>{const b=document.createElement('button');b.id='subt'+m+'-'+j;b.setAttribute('role','tab');b.setAttribute('aria-controls','sub'+m+'-'+j);b.setAttribute('aria-selected',j===0?'true':'false');b.tabIndex=j===0?0:-1;b.textContent=nm;b.addEventListener('click',()=>subSet(+m,j));bar.appendChild(b)});
 bar.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const k=e.code;if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();e.stopPropagation();const L=SUBS[m].length;subSet(+m,(subSt[m]+(k==='ArrowRight'?1:L-1))%L)}})});
for(let d=1;d<=9;d++)FN["sub"+d]=((x)=>()=>subKey(x))(d);

const SK='kb.settings';
function saveSettings(){try{localStorage.setItem(SK,JSON.stringify({bank:st.bank,inst:st.inst,oct:st.oct,trans:st.trans,bpm:st.bpm,vol:st.vol,mode:st.mode,perc:st.perc,kit:st.kit,taal:st.taal,raga:st.raga}))}catch(e){}}
function loadSettings(){try{const o=JSON.parse(localStorage.getItem(SK)||'null');if(!o||typeof o!=='object')return null;const n=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,Math.round(v))):d;
 st.bank=n(o.bank,0,NBANKS-1,0);st.inst=n(o.inst,0,CNT(st.bank)-1,0);st.oct=n(o.oct,-4,4,0);st.trans=n(o.trans,-12,12,0);st.bpm=Math.round(n(o.bpm,30,300,120)/5)*5;st.vol=n(o.vol,8,127,100);st.kit=n(o.kit,0,KITS.length-1,0);st.taal=n(o.taal,0,TAALS.length-1,0);st.raga=n(o.raga,0,RAGAS.length-1,0);st.perc=!!o.perc;
 return {mode:n(o.mode,0,3,0)}}catch(e){return null}}
window.addEventListener('beforeunload',e=>{if(rec.frames>=2000&&!rec.saved){e.preventDefault();e.returnValue=''}});
const CD={ArrowLeft:"Control plus Left arrow: transpose down one semitone",ArrowRight:"Control plus Right arrow: transpose up one semitone",ArrowUp:"Control plus Up arrow: volume up",ArrowDown:"Control plus Down arrow: volume down",KeyS:"Control S: save the recording as an MP3 file",KeyP:"Control P: play the recording, or stop playback",KeyA:"Practice: next alankar or palta exercise",KeyI:"Practice: tempo trainer on or off",KeyY:"Practice: drone sa note up",KeyM:"Learning or Swarlipi: play or stop the lesson",KeyV:"Learning or Swarlipi: previous lesson",KeyB:"Learning or Swarlipi: repeat the lesson",Enter:"Swarlipi: play the notation and record it",BracketLeft:"Swarlipi: previous saved composition",BracketRight:"Swarlipi: next saved composition",Delete:"Swarlipi: delete the opened composition"};
const ROWS=[].concat([["Backtick (the key left of 1, under Escape)", "Command key for global commands. Press it, then one more key. A low tick sounds. Escape cancels"], ["Backslash (above Enter)", "Command key for the commands of the current mode. Press it, then one more key. A high tick sounds. Escape cancels"], ["Home", "Reset octave and transpose to zero"], ["F4", "Start or stop the taal"], ["F8 and F9", "Previous and next drum kit"], ["F10", "Self-voicing on or off: the app speaks every announcement in Marathi"], ["Control Left and Right arrows", "Transpose down and up one semitone"], ["Control Up and Down arrows", "Volume up and down"], ["Control S", "Save the recording as an MP3 file"], ["Control P", "Play the recording, or stop playback"], ["Control A (Practice mode)", "Next alankar or palta exercise"], ["Control I (Practice mode)", "Tempo trainer on or off"], ["Control Y (Practice mode)", "Drone sa note up"], ["Control M (Learning or Swarlipi mode)", "Play or stop the lesson"], ["Control V (Learning or Swarlipi mode)", "Previous lesson"], ["Control B (Learning or Swarlipi mode)", "Repeat the lesson"], ["Control Enter (Swarlipi mode)", "Play the notation and record it. Press Enter again to stop, then type a name to save the MP3"], ["Control Left or Right bracket (Swarlipi mode)", "Previous or next saved composition"], ["Control Delete (Swarlipi mode)", "Delete the opened composition. Press twice to confirm"], ["Z S X D C V G B H N J M , L . ; /", "Lower row of notes, white and black keys like a piano"], ["Q 2 W 3 E R 5 T 6 Y 7 U I 9 O 0 P [ = ]", "Upper row of notes, one octave higher"], ["Left and Right arrows", "Octave down and up"], ["Up and Down arrows", "Next and previous instrument in the bank (kit in percussion mode)"], ["Page Up and Page Down", "Next and previous bank, announced by name"], ["Space (hold)", "Sustain pedal"], ["Escape", "All notes off"], ["S R G M P D N (Swarlipi mode)", "Type a note: sa, re, ga, ma, pa, dha, ni"], ["Shift with R, G, M, D or N (Swarlipi mode)", "Komal or tivra form of the note"], ["Comma or Period (Swarlipi mode)", "The next note is in the lower or higher octave"], ["Space (Swarlipi mode)", "Add a rest"], ["Backspace (Swarlipi mode)", "Delete the last note"], ["Enter (Swarlipi mode)", "Play a preview of the notation. Press Enter again to stop"]],GLROWS(),MLROWS());
function buildHelp(){const tb=document.querySelector('#keys tbody');ROWS.forEach(r=>{const tr=document.createElement('tr');tr.innerHTML='<td></td><td></td>';tr.children[0].textContent=r[0];tr.children[1].textContent=r[1];tb.appendChild(tr)});
 let m="Lower row, base C3: ";LOWER.forEach((c,i)=>m+=KEYNAME(c)+"="+NN[i%12]+(i>=12?" (next octave)":"")+"; ");m+=" Upper row, base C4: ";UPPER.forEach((c,i)=>m+=KEYNAME(c)+"="+NN[i%12]+"; ");$('map').textContent=m;
 let d="With octave 0: ";[...LOWER,...UPPER].forEach((c,i)=>{const n=35+i;if(n<=81)d+=KEYNAME(c)+"="+DRUMS[n]+"; "});$('drummap').textContent=d;
 let tm="";[...LOWER,...UPPER].forEach((c,i)=>tm+=KEYNAME(c)+"="+TABLAK[i][0]+"; ");$('tablamap').textContent=tm;}
/* Swarlipi help lessons (Marathi audio), mirrored on the Learning-mode patterns */
const SWLESSONS=[["sw1","What swarlipi is"],["sw2","Typing the swaras"],["sw3","Taal and tempo"],["sw4","Swarlipi on every instrument"],["sw5","Preview and record"],["sw6","Saving and your saved compositions"]];
function swLessonLabel(){return "Swarlipi help, lesson "+(st2.swLesson+1)+" of "+SWLESSONS.length+", "+SWLESSONS[st2.swLesson][1]}
async function loadSwLesson(i){const f="lessons/"+SWLESSONS[i][0]+".mp3";if(!(f in lessonBufs)){try{const r=await fetch(f);lessonBufs[f]=r.ok?await ctx.decodeAudioData(await r.arrayBuffer()):null}catch(e){lessonBufs[f]=null}}}
function playSwLesson(){stopSwLesson(true);const i=st2.swLesson;const f="lessons/"+SWLESSONS[i][0]+".mp3";const b=lessonBufs[f];
 if(b===null){say(swLessonLabel()+". The audio is not available in this build.");return}
 if(!b){say(swLessonLabel()+". Loading.");st2.wantSwLesson=true;loadSwLesson(i).then(()=>{if(st2.wantSwLesson&&st2.swLesson===i)playSwLesson()});return}
 st2.wantSwLesson=false;lessonSrc=ctx.createBufferSource();lessonSrc.buffer=b;lessonSrc.connect(master);
 lessonSrc.onended=()=>{lessonSrc=null;say("Lesson finished. Control M plays it again, Backslash then N for the next help lesson.")};
 lessonSrc.start();say(swLessonLabel()+". Playing. Control M stops.")}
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
 if(!e.__syn&&down&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!(st.mode===3&&naming.on)){
  if(leader.k){if(/^(Shift|Control|Alt|Meta|CapsLock)/.test(c))return;const k=leader.k;leaderEnd();e.preventDefault();if(c==="Escape"){say("Command cancelled");return}leaderRun(k,e);return}
  if(c==="Backquote"||c==="Backslash"){e.preventDefault();if(e.repeat)return;if(st.ih)say((c==="Backquote"?"Backtick":"Backslash")+". Press the next key.");leaderArm(c);tick(c==="Backquote"?660:990);return}
  if(st.ih&&ihPlain(e,c))return}
 if(st.ih&&!down&&!e.__syn)return;
 if(st.ih&&!e.__syn&&down){e.preventDefault();say(CD[c]||'That Control combination does nothing in the app.');return}
 if(e.ctrlKey||e.altKey||e.metaKey){if(!down)return;
  if(e.ctrlKey&&!e.altKey){let h=true;
   if(c==="ArrowLeft"){st.trans=Math.max(-12,st.trans-1);apply();sayF("Transpose "+st.trans)}
   else if(c==="ArrowRight"){st.trans=Math.min(12,st.trans+1);apply();sayF("Transpose "+st.trans)}
   else if(c==="ArrowUp"){st.vol=Math.min(127,st.vol+8);apply();sayF("Volume "+st.vol)}
   else if(c==="ArrowDown"){st.vol=Math.max(8,st.vol-8);apply();sayF("Volume "+st.vol)}
   else if(c==="KeyS"){saveTake("mp3")}
   else if(c==="KeyP"){togglePlay()}
   else if(c==="KeyA"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else{st.alankar=(st.alankar+1)%ALANKARS.length;if(st.patMode===1){startPat(1)}else{say(ALANKARS[st.alankar].n)}}}
   else if(c==="KeyI"){st.trainer=!st.trainer;say(st.trainer?("Tempo trainer on. During alankar or aroh avaroh, the tempo rises by 5 every two rounds, up to 200."):("Tempo trainer off. Tempo stays "+st.bpm+"."))}
   else if(c==="KeyY"){if(st.mode===1){st.droneSa=(st.droneSa+1)%12;if(drone.g)startDrone();say(droneInfo())}else{say("That works in Practice mode. Press Backtick then O to switch modes.")}}
   else if(c==="KeyM"){if(st.mode===3){if(lessonSrc){stopSwLesson(true)}else{playSwLesson()}}else if(st.mode!==2){say("That works in Learning or Swarlipi mode. Press Backtick then O to switch modes.")}else if(lessonSrc){stopLesson(true)}else{playLesson()}}
   else if(c==="KeyV"){if(st.mode===3){st2.swLesson=(st2.swLesson+SWLESSONS.length-1)%SWLESSONS.length;playSwLesson()}else if(st.mode!==2){say("That works in Learning or Swarlipi mode. Press Backtick then O to switch modes.")}else{st.lesson=(st.lesson+curLessons().length-1)%curLessons().length;playLesson()}}
   else if(c==="Enter"){if(st.mode!==3){say("That works in Swarlipi mode. Press Backtick then O to switch modes.")}else{if(swPlaying)swStop(false);else swStart(true)}}
   else if(c==="BracketLeft"){if(st.mode!==3){say("That works in Swarlipi mode. Press Backtick then O to switch modes.")}else swBrowse(-1)}
   else if(c==="BracketRight"){if(st.mode!==3){say("That works in Swarlipi mode. Press Backtick then O to switch modes.")}else swBrowse(1)}
   else if(c==="Delete"){if(st.mode!==3){say("That works in Swarlipi mode. Press Backtick then O to switch modes.")}else swDelete()}
   else if(c==="KeyB"){if(st.mode===3){playSwLesson()}else if(st.mode!==2){say("That works in Learning or Swarlipi mode. Press Backtick then O to switch modes.")}else{playLesson()}}
      else if(/^Digit[1-8]$/.test(c)&&(+c.slice(5)-1)<CNT(st.bank)){st.inst=+c.slice(5)-1;st.perc=false;apply();sayF(describe())}
   else if(c==="KeyE"){saveTake("wav")}   else if(c==="KeyL"){setMode((st.mode+1)%5)}   else if(c==="KeyR"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else{st.raga=(st.raga+1)%RAGAS.length;say("Raga "+RAGAS[st.raga].n+": "+RAGAS[st.raga].sar);showNow()}}   else if(c==="KeyT"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else{st.raga=(st.raga+RAGAS.length-1)%RAGAS.length;say("Raga "+RAGAS[st.raga].n+": "+RAGAS[st.raga].sar);showNow()}}   else if(c==="KeyG"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else if(st.patMode===1){stopPat();say("Alankar stopped.")}else{startPat(1)}}   else if(c==="KeyO"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else if(st.patMode===2){stopPat();say("Aroh avaroh loop off.")}else{startPat(2)}}   else if(c==="KeyK"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else if(st.patMode===3){stopPat();say("Swar sadhana off.")}else{startPat(3)}}   else if(c==="KeyF"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else if(st.patMode===4){stopPat();say("Call and response off.")}else{startPat(4)}}   else if(c==="KeyD"){if(st.mode!==1){say("That works in Practice mode. Press Backtick then O to switch modes.")}else if(drone.g){stopDrone();say("Tanpura drone off.")}else{startDrone();say(droneInfo()+". On. Ctrl+D stops it.")}}   else if(c==="KeyH"){if(st.mode===1){st.droneSa=(st.droneSa+11)%12;if(drone.g)startDrone();say(droneInfo())}else{say("That works in Practice mode. Press Backtick then O to switch modes.")}}   else if(c==="KeyU"){if(st.mode===1){st.droneAcc=st.droneAcc===7?4:st.droneAcc===4?-1:7;if(drone.g)startDrone();say(droneInfo())}else{say("That works in Practice mode. Press Backtick then O to switch modes.")}}   else if(c==="KeyN"){if(st.mode===3){st2.swLesson=(st2.swLesson+1)%SWLESSONS.length;playSwLesson()}else if(st.mode!==2){say("That works in Learning or Swarlipi mode. Press Backtick then O to switch modes.")}else{st.lesson=(st.lesson+1)%curLessons().length;playLesson()}}   else if(c==="KeyJ"){if(st.mode!==2){say("That works in Learning mode. Press Backtick then O to switch modes.")}else{const d=e.shiftKey?-1:1;st.series=(st.series+d+SERIES.length)%SERIES.length;st.lesson=0;say("Series "+(st.series+1)+" of "+SERIES.length+", "+SERIES[st.series][0]+". "+curLessons().length+" lessons.");playLesson()}}
   else h=false;
   if(h)e.preventDefault();}
  return}
 if(st.mode===3&&naming.on){if(namingKey(e,c))return}
 if(st.mode===3&&down&&!e.repeat&&swKey(e,c,true))return;
 if(c==="Space"){e.preventDefault();if(down&&!e.repeat){st.sustain=true;synth.controllerChange(0,64,127);synth.controllerChange(9,64,127)}else if(!down&&!st.sticky){st.sustain=false;synth.controllerChange(0,64,0);synth.controllerChange(9,64,0);for(const [n,v] of cvoices){customOff(v)}cvoices.clear()}return}
 if(!down){const h=held.get(c);if(h!==undefined){held.delete(c);if(h.cv){if(st.sustain&&!h.cv.one){cvoices.set(h.n,h.cv)}else customOff(h.cv)}else synth.noteOff(h.ch,h.n)}return}
 if(KEYIDX[c]!==undefined){e.preventDefault();if(e.repeat||held.has(c))return;const i=KEYIDX[c];
  if(!st.perc&&st.bank===17){const e2=TABLAK[i]||TABLAK[0];e2[1].forEach(nm=>sample(nm,1,0));say(e2[0]);return}
  const n=noteFor(c);if(st.mode===1)paCheck(n);
  if(!st.perc&&st.bank>=18){const cv=customOn(st.bank,n);if(cv)held.set(c,{cv});return}
  const ch=st.perc?9:0;held.set(c,{ch,n});synth.noteOn(ch,n,100);return}
 if(e.repeat&&!/^Arrow|^Page/.test(c))return;
 if(/^F(1|2|3|5|6|7|11|12)$/.test(c)&&!e.__syn)return;
 let h=true;
 switch(c){
  case"ArrowLeft":st.oct=Math.max(-4,st.oct-1);apply();sayF("Octave "+(st.oct>=0?"plus ":"minus ")+Math.abs(st.oct));break;
  case"ArrowRight":st.oct=Math.min(4,st.oct+1);apply();sayF("Octave "+(st.oct>=0?"plus ":"minus ")+Math.abs(st.oct));break;
  case"ArrowUp":case"ArrowDown":{const d=c==="ArrowUp"?1:-1;
    if(st.perc){st.kit=(st.kit+d+KITS.length)%KITS.length}else{st.inst=(st.inst+d+CNT(st.bank))%CNT(st.bank)}
    apply();sayF(st.perc?KITS[st.kit][1]:("Instrument "+(st.inst+1)+", "+instName()));break}
  case"PageUp":case"PageDown":{const d=c==="PageDown"?1:-1;st.bank=(st.bank+d+NBANKS)%NBANKS;st.inst=0;st.perc=false;apply();sayF("Bank "+(st.bank+1)+" of "+NBANKS+", "+BANKS[st.bank]+". Instrument 1, "+instName());break}
  case"F1":setMode(4);break;
  case"F2":if(TAALS[st.taal].loop){say("This is a real recording. The tempo cannot be changed.");break}st.bpm=Math.max(30,st.bpm-5);showNow();sayF("Tempo "+st.bpm+" beats per minute");break;
  case"F3":if(TAALS[st.taal].loop){say("This is a real recording. The tempo cannot be changed.");break}st.bpm=Math.min(300,st.bpm+5);showNow();sayF("Tempo "+st.bpm+" beats per minute");break;
  case"F4":if(st.playing){stopTaal();showNow();say("Taal stopped")}else{startTaal();showNow();say(TAALS[st.taal].loop?("Playing "+taalInfo()):(taalInfo()+", started"))}break;
  case"F5":case"F6":{const d=c==="F6"?1:-1;st.taal=(st.taal+d+TAALS.length)%TAALS.length;step=0;if(st.playing&&TAALS[st.taal].loop){stopTaal();showNow();say(taalInfo()+". Stopped. Press F4 to start.")}else{showNow();say(taalInfo()+(st.playing?", playing":""))}break}
  case"F7":st.perc=!st.perc;allOff();apply();say(st.perc?"Percussion mode on. "+KITS[st.kit][1]:"Percussion mode off. "+describe());break;
  case"F8":case"F9":{const d=c==="F9"?1:-1;st.kit=(st.kit+d+KITS.length)%KITS.length;apply();sayF(KITS[st.kit][1]);break}
  case"F10":st.voice=!st.voice;if(!st.voice){stopVoice();if(speechOk)speechSynthesis.cancel()}say(st.voice?"Self-voicing on. The app now speaks every announcement in Marathi.":"Self-voicing off. Only your screen reader speaks.");break;
  case"F11":{if(playSrc)togglePlay();
   if(rec.on){rec.on=false;say("Recording stopped, "+recDur()+" seconds. Press Control S to save it as an MP3, Backtick then W for a WAV file, or Control P to play it.")}
   else{resetTake();rec.on=true;say("Recording started. Everything you play is recorded. Press Backtick then R again to stop.")}break}
  case"F12":say(describe()+". Octave "+st.oct+", transpose "+st.trans+", volume "+st.vol+". "+taalInfo()+", "+(st.playing?"playing":"stopped")+(rec.on?". Recording, "+recDur()+" seconds":""));break;
  case"Escape":allOff();if(pa.on){pa.on=false;clearTimeout(pa.t);say("All notes off. Play along stopped.");break}say("All notes off");break;
  case"Home":st.oct=0;st.trans=0;apply();sayF("Octave and transpose reset to zero");break;
  default:h=false}
 if(h)e.preventDefault();}
window.addEventListener('keydown',e=>onKey(e,true));
window.addEventListener('keyup',e=>onKey(e,false));
window.addEventListener('blur',()=>{if(st.ready){allOff();stopPat();stopDrone();stopLesson(false)}});
buildHelp();
const LG=c=>()=>leaderRun('Backquote',{code:c,shiftKey:false});
const LB=(c,sh)=>()=>leaderRun('Backslash',{code:c,shiftKey:!!sh});
(function(){const B=[["Next instrument","ArrowUp"],["Previous instrument","ArrowDown"],["Next bank","PageDown"],["Previous bank","PageUp"],["Octave down","ArrowLeft"],["Octave up","ArrowRight"],["Start or stop taal","F4"],["Previous kit","F8"],["Next kit","F9"],["All notes off","Escape"]];
 const fake=code=>({code,__syn:true,ctrlKey:false,altKey:false,metaKey:false,repeat:false,preventDefault(){}});
 B.forEach(([t,c])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>onKey(fake(c),true);$('ctlbtns').appendChild(b)});
 [['Previous taal',LG('Comma')],['Next taal',LG('Period')],['Tempo down',LG('Minus')],['Tempo up',LG('Equal')],['Percussion mode on or off',LG('KeyP')],['Say status',LG('KeyS')],['Keys table',LG('KeyH')],['Record start or stop',LG('KeyR')],['Switch mode',LG('KeyO')],['Save recording as WAV',LG('KeyW')],['MIDI keyboard on or off',LG('KeyD')]].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;$('ctlbtns').appendChild(b)});
 [['Keep recording in this browser',LG('KeyK')],['Previous kept recording',LG('BracketLeft')],['Next kept recording',LG('BracketRight')],['Delete kept recording',LG('Delete')]].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;$('recbtns').appendChild(b)});
 const names=["C","C sharp","D","D sharp","E","F","F sharp","G","G sharp","A","A sharp","B","C high"];
 LOWER.slice(0,13).forEach((c,i)=>{const b=document.createElement('button');b.textContent=names[i];b.setAttribute('aria-label','Play '+names[i]);b.tabIndex=-1;b.onclick=()=>{onKey(fake(c),true);setTimeout(()=>onKey(fake(c),false),700)};$('notebtns').appendChild(b)});
 [['Test my sound',()=>FN.testSound()],['Sticky sustain on or off',()=>FN.toggleSticky()],['Input help on or off',()=>FN.toggleIH()],['Reset octave and transpose',()=>onKey({code:'Home',repeat:false,__syn:true,preventDefault(){}},true)]].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;$('ctlbtns').appendChild(b)});
 const v=document.createElement('button');v.textContent='Volume up';v.onclick=()=>onKey({code:'ArrowUp',__syn:true,ctrlKey:true,altKey:false,metaKey:false,repeat:false,preventDefault(){}},true);$('ctlbtns').appendChild(v);
 const w=document.createElement('button');w.textContent='Volume down';w.onclick=()=>onKey({code:'ArrowDown',__syn:true,ctrlKey:true,altKey:false,metaKey:false,repeat:false,preventDefault(){}},true);$('ctlbtns').appendChild(w);
 [["Save recording as MP3","KeyS"],["Play recording or stop","KeyP"]].forEach(([t,c,sh])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>onKey({code:c,__syn:true,ctrlKey:true,shiftKey:!!sh,altKey:false,metaKey:false,repeat:false,preventDefault(){}},true);$('ctlbtns').appendChild(b)});
 const MK=(arr,target,ctrl)=>arr.forEach(([t,c,sh])=>{const b=document.createElement('button');b.textContent=t;b.onclick=ctrl==='B'?LB(c,sh):()=>onKey({code:c,__syn:true,ctrlKey:ctrl,shiftKey:!!sh,altKey:false,metaKey:false,repeat:false,preventDefault(){}},true);$(target).appendChild(b)});
 MK([["Swarlipi: play preview","Enter"],["Swarlipi: rest","Space"],["Swarlipi: delete last note","Backspace"]],'swedit',false);
 MK([["Swarlipi: play and record","Enter"]],'swedit',true);
 MK([["Swarlipi: previous saved composition","BracketLeft"],["Swarlipi: next saved composition","BracketRight"],["Swarlipi: delete opened composition","Delete"]],'swcomp',true);
 MK([["Swarlipi: play or stop help lesson","KeyM"],["Swarlipi: previous help lesson","KeyV"],["Swarlipi: repeat help lesson","KeyB"]],'swhelp',true);
 MK([["Swarlipi: next help lesson","KeyN"]],'swhelp','B');
 MK([["Practice: next alankar","KeyA"],["Practice: tempo trainer","KeyI"]],'pbtns1',true);
 MK([["Practice: next raga","KeyR"],["Practice: previous raga","KeyT"],["Practice: start or stop alankar","KeyG"],["Practice: aroh avaroh loop","KeyO"],["Practice: swar sadhana","KeyK"],["Practice: call and response","KeyF"],["Practice: play along on or off","KeyP"],["Practice: repeat play-along note","KeyL"]],'pbtns1','B');
 MK([["Practice: drone sa up","KeyY"]],'dronebtns',true);
 MK([["Practice: tanpura drone on or off","KeyD"],["Practice: drone sa down","KeyH"],["Practice: drone companion note","KeyU"]],'dronebtns','B');
 MK([["Learning: play or stop lesson","KeyM"],["Learning: previous lesson","KeyV"],["Learning: repeat lesson","KeyB"]],'pbtns2',true);
 MK([["Learning: next lesson","KeyN"],["Learning: next series","KeyJ"],["Learning: previous series","KeyJ","shift"]],'pbtns2','B');
})();
window.__alan=()=>ALANKARS[st.alankar].seq;window.__st=st;window.__bufs=bufs;window.__GM=GM;window.__rec=rec;window.__collect=collectTake;window.__wavBlob=wavBlob;window.__mp3Blob=mp3Blob;window.__saveTake=saveTake;window.__saved=t=>say(t);window.__swLen=()=>swSeq.length;window.__swNaming=()=>naming.on;window.__swClear=()=>{swSeq=[]};
async function init(){
 try{
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  await ctx.audioWorklet.addModule('spessasynth_processor.min.js');
  master=ctx.createGain();master.gain.value=1;master.connect(ctx.destination);
  synth=new Spessa.WorkletSynthesizer(ctx);synth.connect(master);
  const p0=await (await fetch('GeneralUser-GS.sf2.part00')).arrayBuffer();
  const p1=await (await fetch('GeneralUser-GS.sf2.part01')).arrayBuffer();
  const buf=new Uint8Array(p0.byteLength+p1.byteLength);buf.set(new Uint8Array(p0),0);buf.set(new Uint8Array(p1),p0.byteLength);
  await synth.soundBankManager.addSoundBank(buf.buffer,'main');
  try{const b2=await (await fetch('Bansuri-Raw.sf2')).arrayBuffer();await synth.soundBankManager.addSoundBank(b2,'bansuri',100)}catch(e){console.log('bansuri load error',e.message)}
  await loadTabla();await synth.isReady;
  synth.midiChannels[14]&&synth.midiChannels[14].setDrums(true);synth.midiChannels[9].setDrums(true);
  st.ready=true;window.__synth=synth;window.__ctx=ctx;
  synth.controllerChange(14,7,100);synth.programChange(14,0);const rs=loadSettings();apply();if(rs&&rs.mode)setMode(rs.mode,true);st.loaded=true;
  const tap=ctx.createScriptProcessor(4096,2,2);tap.onaudioprocess=ev=>{if(rec.on){const a=ev.inputBuffer;rec.chunks.push([new Float32Array(a.getChannelData(0)),new Float32Array(a.getChannelData(1))]);rec.frames+=a.length}};
  master.connect(tap);tap.connect(ctx.destination);
  setInterval(()=>{if(rec.on&&recDur()>=1200){rec.on=false;say("Recording stopped automatically at 20 minutes. Press Control S to save it as an MP3.")}},2000);
  if(ctx.state!=='running')ctx.resume();
  $('status').focus();vpreload(['mode.live','mode.practice','mode.learning','mode.swarlipi','w.octave','w.transpose','w.volume','w.tempo']);setTimeout(()=>say("Musical Keyboard ready. "+describe()+". "+(rs?"Restored your settings. ":"")+"Press Backtick then H for the keys table."),1100);
  try{[72,76,79].forEach((n,i)=>{setTimeout(()=>{synth.noteOn(0,n,90);setTimeout(()=>synth.noteOff(0,n),i===2?700:220)},i*170)})}catch(e){}
 }catch(err){$('status').textContent='Error: '+err.message;$('alert').textContent='Error loading sounds: '+err.message}
}
init();
})();
