const body = document.body;
const quote = document.getElementById("quote");
const buttons = document.querySelectorAll(".mood");
const playBtn = document.getElementById("playPause");
const volumeSlider = document.getElementById("volume");

let audio = new Audio();
let currentMood = null;

/* Mood Database */
const moods = {

happy:{
bg:"radial-gradient(circle,#332b00,#000)",
text:"Happiness detected ☀️",
song:"../audio/1.mp3"
},

sad:{
bg:"radial-gradient(circle,#001a33,#000)",
text:"Slow down. You're human 💙",
song:"../audio/sad.mp3"
},

chill:{
bg:"radial-gradient(circle,#1a0033,#000)",
text:"Relax mode activated 😌",
song:"../audio/chill.mp3"
},

motivated:{
bg:"radial-gradient(circle,#330000,#000)",
text:"Focus locked 🔥",
song:"../audio/motivated.mp3"
}
};

/* Smooth Fade */
function fadeOut(audioObj, callback){
let vol = audioObj.volume;

let fade = setInterval(()=>{
  if(vol > 0.05){
    vol -= 0.05;
    audioObj.volume = vol;
  }else{
    clearInterval(fade);
    audioObj.pause();
    callback();
  }
},50);
}

/* Mood Click */
buttons.forEach(btn=>{
btn.onclick = ()=>{

let mood = btn.dataset.mood;
currentMood = mood;

/* Save mood */
localStorage.setItem("lastMood", mood);

body.style.background = moods[mood].bg;
quote.textContent = moods[mood].text;

fadeOut(audio, ()=>{
  audio = new Audio(moods[mood].song);
  audio.loop = true;
  audio.volume = volumeSlider.value;
  audio.play();
});

};
});

/* Play / Pause */
playBtn.onclick = ()=>{
if(audio.paused){
audio.play();
playBtn.textContent="⏸ Pause";
}else{
audio.pause();
playBtn.textContent="▶ Play";
}
};

/* Volume */
volumeSlider.oninput = ()=>{
audio.volume = volumeSlider.value;
};

/* Load Last Mood */
window.onload = ()=>{
let savedMood = localStorage.getItem("lastMood");

if(savedMood){
document.querySelector(`[data-mood=${savedMood}]`).click();
}
};

