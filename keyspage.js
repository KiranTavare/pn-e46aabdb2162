/* Generated from app.js data at build time. Do not edit by hand. */
const NN=["C","C sharp","D","D sharp","E","F","F sharp","G","G sharp","A","A sharp","B"];
const KEYNAME=c=>c.replace("Key","").replace("Digit","").replace("Comma",",").replace("Period",".").replace("Semicolon",";").replace("Slash","/").replace("BracketLeft","[").replace("BracketRight","]").replace("Equal","=");

const LOWER=["KeyZ","KeyS","KeyX","KeyD","KeyC","KeyV","KeyG","KeyB","KeyH","KeyN","KeyJ","KeyM","Comma","KeyL","Period","Semicolon","Slash"];
const UPPER=["KeyQ","Digit2","KeyW","Digit3","KeyE","KeyR","Digit5","KeyT","Digit6","KeyY","Digit7","KeyU","KeyI","Digit9","KeyO","Digit0","KeyP","BracketLeft","Equal","BracketRight"];
const DRUMS={35:"Bass Drum 2",36:"Bass Drum 1",37:"Side Stick",38:"Snare",39:"Hand Clap",40:"Electric Snare",41:"Low Floor Tom",42:"Closed Hi-hat",43:"High Floor Tom",44:"Pedal Hi-hat",45:"Low Tom",46:"Open Hi-hat",47:"Low-Mid Tom",48:"Hi-Mid Tom",49:"Crash Cymbal 1",50:"High Tom",51:"Ride Cymbal 1",52:"Chinese Cymbal",53:"Ride Bell",54:"Tambourine",55:"Splash Cymbal",56:"Cowbell",57:"Crash Cymbal 2",58:"Vibraslap",59:"Ride Cymbal 2",60:"Hi Bongo",61:"Low Bongo",62:"Mute Hi Conga",63:"Open Hi Conga",64:"Low Conga",65:"High Timbale",66:"Low Timbale",67:"High Agogo",68:"Low Agogo",69:"Cabasa",70:"Maracas",71:"Short Whistle",72:"Long Whistle",73:"Short Guiro",74:"Long Guiro",75:"Claves",76:"Hi Wood Block",77:"Low Wood Block",78:"Mute Cuica",79:"Open Cuica",80:"Mute Triangle",81:"Open Triangle"};
const TABLAK=[["Dha",["ghe1","na"]],["Ke",["ke1"]],["Na",["na"]],["Te",["te1"]],["Ge",["ghe1"]],["Dhin",["ghe1","tun1"]],["Tun",["tun1"]],["Te ne",["te_ne"]],["Ge soft",["ghe2"]],["Dha soft",["ghe2","na"]],["Dhec",["dhec"]],["Te soft",["te2"]],["Ge hard",["ghe3"]],["Tas",["tas1"]],["Ge",["ghe4"]],["Te m",["te_m"]],["Na open",["na_o"]],["Dha hard",["ghe3","na"]],["Ke sharp",["ke2"]],["Na sharp",["na_s"]],["Ke",["ke3"]],["Dha",["ghe4","tun2"]],["Tun high",["tun2"]],["Tas",["tas2"]],["Dhin hard",["ghe3","tun2"]],["Ge",["ghe5"]],["Dha",["ghe5","na"]],["Tas",["tas3"]],["Dhin",["ghe5","tun1"]],["Re",["re"]],["Ge",["ghe6"]],["Dha",["ghe6","na"]],["Ge",["ghe7"]],["Dha",["ghe7","tun3"]],["Tun open",["tun3"]],["Dha open",["ghe8","na_o"]],["Ge open",["ghe8"]]];
const ASL=[
["Backspace","goHome","Back to Home",null],
["Backquote","goBack","Go back one step. Closes a picker, then returns to the first section, then to Home. On the list of keys it returns to where you came from",null],
["Digit1","modeJump1","Open Playing mode",null],
["Digit2","modeJump2","Open Practice mode",null],
["KeyM","modeCycle","Switch between Playing mode and Practice mode",null],
["Slash","openKeys","Open the full list of keys",null],
["KeyX","toggleIH","Input help on or off: every key tells you what it does without doing it",null],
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
["KeyR","recToggle","Start or stop recording. Playing mode: everything you play. Practice mode: your voice from the microphone together with the backing",[0,1]],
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
["KeyA","instPick","Playing: jump to an instrument by number. Type 1 to 128, then Enter (numbers 13 to 99 go at once). Escape cancels. Main instruments have direct keys: Control Alt plus a letter, listed on the keys page",[0]],
["Digit3","fxPick","Playing: all sound effects on one key. Press, then one key: R reverb, C chorus, V vibrato, S sticky sustain, D percussion mode, N next drum kit, B previous drum kit, Z all effects off. Escape cancels",[0]]];;
const KN=c=>c.replace(/^Key|^Digit/,'').replace("Minus","Minus").replace("Equal","Equals").replace("BracketLeft","Left bracket").replace("BracketRight","Right bracket").replace(/^Arrow(.*)$/,"$1 arrow").replace("Comma","Comma").replace("Slash","Slash");
const ROWS=[["How commands work", "Hold Alt and Shift together, then press one key. Every command works this way."], ["Backtick and Backslash", "Not used anymore."], ["F1", "List of keys (same as Alt Shift Slash)."], ["F2", "Tempo down (same as Alt Shift Minus)."], ["F3", "Tempo up (same as Alt Shift Equals)."], ["F4", "Start or stop the taal (same as Alt Shift T; in Practice mode it turns the tabla on or off)."], ["F5", "Previous taal (same as Alt Shift Comma)."], ["F6", "Next taal (same as Alt Shift Period)."], ["F7", "Percussion mode on or off in Playing mode (same as Alt Shift D)."], ["F8", "Previous drum kit in Playing mode (same as Alt Shift B)."], ["F9", "Next drum kit in Playing mode (same as Alt Shift N)."], ["F10", "Not used."], ["F11", "Start or stop recording (same as Alt Shift R)."], ["F12", "Say the status (same as Alt Shift I)."], ["Control with a letter", "Not used. Only Control Alt plus H P S B T O G V F E switches the main instruments in Playing mode."], ["Z S X D C V G B H N J M , L . ; /", "Lower row of notes, white and black keys like a piano."], ["Q 2 W 3 E R 5 T 6 Y 7 U I 9 O 0 P [ = ]", "Upper row of notes, one octave higher."], ["Left and Right arrows", "Octave down and up."], ["Up and Down arrows", "Next and previous instrument in the bank (kit in percussion mode)."], ["Page Up and Page Down", "Next and previous bank, announced by name."], ["Space (hold)", "Sustain pedal."], ["Escape", "All notes off. Also stops the singing practice."], ["Home", "Reset octave and transpose to zero."]];
const MODES=["Playing","Practice"];
function ASROWS(){return ASL.map(r=>["Alt Shift "+KN(r[0]),(r[3]?r[3].map(i=>MODES[i]).join(" or ")+" mode: ":"")+r[2]])}
const tb=document.querySelector('#keys tbody');ROWS.concat(ASROWS()).forEach(r=>{const tr=document.createElement('tr');const a=document.createElement('td');const b=document.createElement('td');a.textContent=r[0];b.textContent=r[1];tr.appendChild(a);tr.appendChild(b);tb.appendChild(tr)});
let m="Lower row, base C3: ";LOWER.forEach((c,i)=>m+=KEYNAME(c)+"="+NN[i%12]+(i>=12?" (next octave)":"")+"; ");m+=" Upper row, base C4: ";UPPER.forEach((c,i)=>m+=KEYNAME(c)+"="+NN[i%12]+"; ");document.getElementById('map').textContent=m;
let d="With octave 0: ";[...LOWER,...UPPER].forEach((c,i)=>{const n=35+i;if(n<=81)d+=KEYNAME(c)+"="+DRUMS[n]+"; "});document.getElementById('drummap').textContent=d;
let tm="";[...LOWER,...UPPER].forEach((c,i)=>tm+=KEYNAME(c)+"="+TABLAK[i][0]+"; ");document.getElementById('tablamap').textContent=tm;
document.getElementById('ph').focus();

(function(){var S=document.getElementById("kstatus");function say(t){if(!S)return;S.textContent="";setTimeout(function(){S.textContent=t},30)}
function prev(){var p="index.html";try{p=sessionStorage.getItem("mkPrev")||"index.html"}catch(e){}return p}
function back(){var p=prev();say("Going back.");location.href=p}
var bb=document.getElementById("backbtn");if(bb)bb.onclick=back;
document.addEventListener("keydown",function(e){if(e.repeat)return;
 if(e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey){var m={Digit1:"playing.html",Digit2:"practice.html",Backspace:"index.html"}[e.code];
  if(m){e.preventDefault();location.href=m}else if(e.code==="Backquote"){e.preventDefault();back()}return}
 if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.code==="F1"){e.preventDefault();say("This is the list of keys. Alt Shift Backquote goes back.")}},true);
setTimeout(function(){say("List of keys. Alt Shift Backquote goes back, Alt Shift Backspace goes Home.")},300)})();
