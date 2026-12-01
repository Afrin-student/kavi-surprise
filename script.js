
const scenes = [
 {
  caption:"Every beautiful story begins somewhere...",
  title:"The Beginning",
  story:"Two girls met in college. Neither knew that this simple meeting would become one of their favourite memories.",
  dialogue:"Oru normal college day... but an extraordinary friendship. ♡"
 },
 {
  caption:"And then came the first day...",
  title:"It All Started in College",
  story:"From the very first day, a new friendship began. What started as a simple hello slowly became something precious.",
  dialogue:"Who knew that one friendship would mean this much? 🌷"
 },
 {
  caption:"The little things became the biggest memories.",
  title:"Lunch, Laughs & Little Fights",
  story:"Sharing lunch, teasing each other, laughing at silly things. Sometimes the simplest moments become the ones we miss the most.",
  dialogue:"Lunch-ku varradhukku possessiveness mattum podhum! 😂💗"
 },
 {
  caption:"Some secrets need a special person.",
  title:"My Safe Place",
  story:"Not everything can be shared with everyone. But with Kavi, there is trust. The kind of trust that makes you feel understood without explaining everything.",
  dialogue:"Yaar kittayum solladha vishayatha un kitta solluven. That's trust. 💌"
 },
 {
  caption:"A quiet heart can hold so much love.",
  title:"That's So Kavi!",
  story:"Caring, silent, a deep thinker, possessive, supportive and emotional. Sometimes she doesn't express everything in words, but her actions say enough.",
  dialogue:"Scold pannuva... but at the end, support-um pannuva. That's my Kavi! 🥹"
 },
 {
  caption:"Some people become part of our favourite memories.",
  title:"My Favourite Memory",
  story:"College gave us lessons, laughter and countless little moments. But among all those memories, one person stands out.",
  dialogue:"College gave me many memories, but you are my favourite one. 💗"
 },
 {
  caption:"And this is only the beginning...",
  title:"Our Little Forever",
  story:"New places, new chapters and new memories are waiting. No matter how life changes, this friendship will always be special.",
  dialogue:"Kavii × Afiii. Innum neraya memories create pannanum! 🌸"
 }
];

let current=0;
let soundOn=false;
let audio=null;
let timer=null;

const $=id=>document.getElementById(id);

function showScene(){
 const s=scenes[current];
 $("number").textContent="CHAPTER 0"+(current+1);
 $("caption").textContent=s.caption;
 $("heading").textContent=s.title;
 $("story").textContent=s.story;
 $("dialogue").textContent=s.dialogue;
 $("counter").textContent=`0${current+1} / 07`;
 $("progress").style.width=((current+1)/7*100)+"%";
 $("previous").disabled=current===0;
 $("next").textContent=current===6?"Finish ♡":"Next →";
 $("ending").hidden=true;
 $("movie").scrollIntoView({behavior:"smooth"});
}

function stopVoice(){
 if("speechSynthesis" in window) speechSynthesis.cancel();
}

function sayStory(){
 stopVoice();
 if(!("speechSynthesis" in window)){
  alert("Narration is not supported in this browser.");
  return;
 }
 const s=scenes[current];
 const speech=new SpeechSynthesisUtterance(s.story+" "+s.dialogue);
 speech.lang="en-IN";
 speech.rate=.88;
 speech.pitch=1.05;
 speechSynthesis.speak(speech);
}

$("begin").addEventListener("click",()=>{
 $("opening").hidden=true;
 $("movie").hidden=false;
 showScene();
 petals();
});

$("next").addEventListener("click",()=>{
 stopVoice();
 if(current<6){
  current++;
  showScene();
 }else{
  $("ending").hidden=false;
  $("ending").scrollIntoView({behavior:"smooth"});
  petals(35);
 }
});

$("previous").addEventListener("click",()=>{
 if(current>0){current--;stopVoice();showScene();}
});

$("voice").addEventListener("click",sayStory);

$("letterButton").addEventListener("click",()=>{
 $("letter").hidden=!$("letter").hidden;
 $("letterButton").textContent=$("letter").hidden?
 "Open your little letter 💌":"Close letter ♡";
});

function petals(amount=20){
 const box=$("petals");
 const symbols=["🌸","♡","✿","🌷","✨"];
 for(let i=0;i<amount;i++){
  const p=document.createElement("span");
  p.className="petal";
  p.textContent=symbols[Math.floor(Math.random()*symbols.length)];
  p.style.left=Math.random()*100+"%";
  p.style.animationDuration=(5+Math.random()*5)+"s";
  p.style.fontSize=(13+Math.random()*18)+"px";
  box.appendChild(p);
  setTimeout(()=>p.remove(),11000);
 }
}

$("sound").addEventListener("click",()=>{
 soundOn=!soundOn;
 $("sound").textContent=soundOn?"♫ Sound on":"♫ Sound off";
 if(soundOn){
  try{
   audio=audio||new (window.AudioContext||window.webkitAudioContext)();
   const notes=[261.63,329.63,392,329.63];
   notes.forEach((n,i)=>{
    const osc=audio.createOscillator();
    const gain=audio.createGain();
    osc.type="sine";
    osc.frequency.value=n;
    gain.gain.setValueAtTime(.0001,audio.currentTime+i*.4);
    gain.gain.exponentialRampToValueAtTime(.025,audio.currentTime+i*.4+.1);
    gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+i*.4+.6);
    osc.connect(gain);gain.connect(audio.destination);
    osc.start(audio.currentTime+i*.4);
    osc.stop(audio.currentTime+i*.4+.65);
   });
  }catch(e){}
 }
});
