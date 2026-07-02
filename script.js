// ======================
// PIN LOGIN
// ======================

function checkPin(){

const pin =
document
.getElementById("pin")
.value
.trim();

if(
pin ===
"cai kesayangan kael"
){

const music =
document.getElementById(
"music"
);

music.play()
.catch(()=>{});

nextSlide(2);

}else{

document
.getElementById("error")
.innerHTML =
"PIN salah sayang 🥺❤️";

}

}

// ENTER UNTUK LOGIN

document
.getElementById("pin")
.addEventListener(
"keydown",
function(e){

if(
e.key === "Enter"
){
checkPin();
}

}
);

// ======================
// GANTI SLIDE
// ======================

function nextSlide(num){

document
.querySelectorAll(".slide")
.forEach(slide=>{

slide.classList.remove(
"active"
);

});

document
.getElementById(
"slide"+num
)
.classList.add(
"active"
);

}

// ======================
// LOVE FLOATING
// ======================

const hearts =
document.getElementById(
"hearts"
);

for(
let i=0;
i<12;
i++
){

const heart =
document.createElement(
"div"
);

heart.className =
"heart";

const icons = [
"💖",
"💕",
"💗",
"💘",
"💝"
];

heart.innerHTML =
icons[
Math.floor(
Math.random()*
icons.length
)
];

heart.style.left =
Math.random()*100
+"%";

heart.style.fontSize =
(
15+
Math.random()*30
)
+"px";

heart.style.animationDuration =
(
5+
Math.random()*10
)
+"s";

hearts.appendChild(
heart
);

}

// ======================
// GAME TANGKAP HATI
// ======================

const target =
document.getElementById(
"loveTarget"
);

const scoreText =
document.getElementById(
"score"
);

let score = 0;

function moveHeart(){

const area =
document.getElementById(
"gameArea"
);

if(!area) return;

const maxX =
area.clientWidth - 90;

const maxY =
area.clientHeight - 90;

const randomX =
Math.random() * maxX;

const randomY =
Math.random() * maxY;

target.style.left =
randomX + "px";

target.style.top =
randomY + "px";

}

if(target){

moveHeart();

target.addEventListener(
"click",
function(){

score++;

scoreText.innerHTML =
score + " / 10";

moveHeart();

if(score >= 10){

setTimeout(()=>{

alert(
"💖 Selamat! Surat berhasil dibuka 💖"
);

nextSlide(5);

},500);

}

}
);

}

// ======================
// EFEK SURAT
// ======================

window.addEventListener(
"load",
function(){

setTimeout(()=>{

moveHeart();

},500);

}
);