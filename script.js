// Wait until the page has fully loaded

document.addEventListener("DOMContentLoaded", function () {

    // Get the Dark Mode button
    const darkModeBtn = document.getElementById("darkModeBtn");

    // If the button doesn't exist on the page, stop
    if (!darkModeBtn) {
        return;
    }

    // Check if Dark Mode was previously enabled
    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");
        darkModeBtn.textContent = "☀️ Light Mode";

    }

    // Toggle Dark Mode
    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            darkModeBtn.textContent = "☀️ Light Mode";
            localStorage.setItem("theme", "dark");

        } else {

            darkModeBtn.textContent = "🌙 Dark Mode";
            localStorage.setItem("theme", "light");

        }

    });

});
/* ==========================
   PARTICLES
========================== */

const particles = document.getElementById("particles");

if(particles){

    for(let i=0;i<40;i++){

        let particle=document.createElement("div");

        particle.classList.add("particle");

        particle.style.left=Math.random()*100+"%";

        particle.style.animationDuration=(6+Math.random()*10)+"s";

        particle.style.animationDelay=Math.random()*5+"s";

        particle.style.opacity=Math.random();

        particles.appendChild(particle);

    }

}
/* ==========================
   TYPING EFFECT
========================== */

const typing=document.getElementById("typing");

if(typing){

const words=[

"Computer Science Student",

"Web Developer",

"Future Software Engineer",

"Cybersecurity Enthusiast"

];

let wordIndex=0;

let charIndex=0;

let deleting=false;

function type(){

let current=words[wordIndex];

if(!deleting){

typing.textContent=current.substring(0,charIndex++);

if(charIndex>current.length){

deleting=true;

setTimeout(type,1500);

return;

}

}else{

typing.textContent=current.substring(0,charIndex--);

if(charIndex<0){

deleting=false;

wordIndex=(wordIndex+1)%words.length;

}

}

setTimeout(type,deleting?50:100);

}

type();

}
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function(){

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){

        menuToggle.innerHTML = "✖";

    }else{

        menuToggle.innerHTML = "☰";

    }

});