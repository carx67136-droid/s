// Lampu berjalan SEKAR

const huruf = document.querySelectorAll(".nama span");

let index = 0;
let arah = 1;

setInterval(() => {

    huruf.forEach(h => h.classList.remove("active"));

    huruf[index].classList.add("active");

    index += arah;

    if(index === huruf.length - 1){
        arah = -1;
    }

    if(index === 0){
        arah = 1;
    }

},250);


// pindah halaman

let btn = document.getElementById("btn");
let page1 = document.getElementById("page1");
let page2 = document.getElementById("page2");

btn.onclick = ()=>{

page1.style.display="none";
page2.style.display="flex";

ketik();

}


// animasi ketikan

const teks = ` pagi, sayangg ❤️

Semoga hari ini membawa banyak senyuman,
sedikit masalah,
dan banyak hal yang membuatmu bahagia. 🌷

Jangan lupa sarapan yaa ☕❤️

Tetap semangat menjalani hari.
Kalau capek, istirahatlah sejenak.

Dan jangan lupa,
ada seseorang yang selalu mendoakanmu dalam diam. 🤍

Have a beautiful day,
my favorite person ❤️`;

let i = 0;

function ketik(){

if(i < teks.length){

document.getElementById("typing").innerHTML +=
teks.charAt(i) === "\n" ? "<br>" : teks.charAt(i);

i++;

setTimeout(ketik,70);

}

}


// tombol I LOVE YOU

document.getElementById("love").onclick=()=>{

setInterval(()=>{

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="absolute";
heart.style.left=Math.random()*100+"vw";
heart.style.top="-50px";
heart.style.fontSize=(20+Math.random()*30)+"px";

document.body.appendChild(heart);

let turun=setInterval(()=>{

heart.style.top=(heart.offsetTop+4)+"px";

if(heart.offsetTop>window.innerHeight){

heart.remove();
clearInterval(turun);

}

},15);

},150);

}