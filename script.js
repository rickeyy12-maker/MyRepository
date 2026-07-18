/*==================================================
            HAMBURGER MENU
==================================================*/

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click", ()=>{

        navLinks.classList.toggle("active");

    });

}

/*==================================================
                DARK MODE
==================================================*/

const darkModeBtn = document.getElementById("darkModeBtn");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark-mode");

    if(darkModeBtn){

        darkModeBtn.textContent="☀️ Light Mode";

    }

}

if(darkModeBtn){

    darkModeBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            localStorage.setItem("theme","dark");

            darkModeBtn.textContent="☀️ Light Mode";

        }

        else{

            localStorage.setItem("theme","light");

            darkModeBtn.textContent="🌙 Dark Mode";

        }

    });

}

/*==================================================
            FADE-IN ANIMATION
==================================================*/

const fadeElements=document.querySelectorAll(".fade-in");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:0.2});

fadeElements.forEach(el=>observer.observe(el));

/*==================================================
        ANIMATED PROGRESS BARS
==================================================*/

const progressBars=document.querySelectorAll(".progress-fill");

const progressObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const bar=entry.target;

const target=parseInt(bar.dataset.progress);

let count=0;

bar.style.width="0%";

const timer=setInterval(()=>{

count++;

bar.style.width=count+"%";

bar.textContent=count+"%";

if(count>=target){

clearInterval(timer);

}

},18);

progressObserver.unobserve(bar);

}

});

},{threshold:0.5});

progressBars.forEach(bar=>{

progressObserver.observe(bar);

});

/*==================================================
            ACTIVE NAVIGATION
==================================================*/

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){

link.classList.add("active");

}

});

});
/*==================================================
            ACADEMIC PLANNER
==================================================*/

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

/*---------- Load Saved Tasks ----------*/

if(taskList){

    loadTasks();

}

/*---------- Add Task ----------*/

function addTask(){

    if(!taskInput) return;

    const task = taskInput.value.trim();

    if(task===""){

        alert("Please enter a task.");

        return;

    }

    createTask(task,false);

    saveTasks();

    taskInput.value="";

    taskInput.focus();

}

/*---------- Create Task ----------*/

function createTask(task,completed){

    const li=document.createElement("li");

    const span=document.createElement("span");

    span.textContent=task;

    if(completed){

        span.classList.add("completed");

    }

    const buttonBox=document.createElement("div");

    buttonBox.className="task-buttons";

    const completeBtn=document.createElement("button");

    completeBtn.innerHTML="✔";

    completeBtn.className="complete-btn";

    completeBtn.onclick=function(){

        span.classList.toggle("completed");

        saveTasks();

    };

    const deleteBtn=document.createElement("button");

    deleteBtn.innerHTML="🗑";

    deleteBtn.className="delete-btn";

    deleteBtn.onclick=function(){

        li.remove();

        saveTasks();

    };

    buttonBox.appendChild(completeBtn);

    buttonBox.appendChild(deleteBtn);

    li.appendChild(span);

    li.appendChild(buttonBox);

    taskList.appendChild(li);

}

/*---------- Save Tasks ----------*/

function saveTasks(){

    if(!taskList) return;

    const tasks=[];

    document.querySelectorAll("#taskList li").forEach(li=>{

        tasks.push({

            text:li.querySelector("span").textContent,

            completed:li.querySelector("span").classList.contains("completed")

        });

    });

    localStorage.setItem("plannerTasks",JSON.stringify(tasks));

}

/*---------- Load Tasks ----------*/

function loadTasks(){

    const saved=JSON.parse(localStorage.getItem("plannerTasks")) || [];

    saved.forEach(task=>{

        createTask(task.text,task.completed);

    });

}

/*---------- ENTER KEY ----------*/

if(taskInput){

taskInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){

addTask();

}

});

}

/*==================================================
            LIVE DATE & TIME
==================================================*/

const plannerClock=document.getElementById("plannerClock");

function updateClock(){

if(!plannerClock) return;

const now=new Date();

plannerClock.innerHTML=now.toLocaleString();

}

setInterval(updateClock,1000);

updateClock();
/*==================================================
            TYPING EFFECT
==================================================*/

const typingElement = document.getElementById("typing");

const words = [
    "Computer Science Student",
    "Frontend Developer",
    "Future Full Stack Developer",
    "Cybersecurity Enthusiast"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect(){

    if(!typingElement) return;

    const currentWord = words[wordIndex];

    if(!deleting){

        typingElement.textContent =
        currentWord.substring(0,letterIndex+1);

        letterIndex++;

        if(letterIndex === currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }

    else{

        typingElement.textContent =
        currentWord.substring(0,letterIndex-1);

        letterIndex--;

        if(letterIndex===0){

            deleting=false;

            wordIndex++;

            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

    }

    setTimeout(typeEffect,deleting?60:120);

}

typeEffect();

/*==================================================
            PARTICLE BACKGROUND
==================================================*/

const particleContainer=document.getElementById("particles");

if(particleContainer){

for(let i=0;i<40;i++){

const particle=document.createElement("span");

particle.className="particle";

particle.style.left=Math.random()*100+"%";

particle.style.animationDuration=
(6+Math.random()*10)+"s";

particle.style.animationDelay=
Math.random()*5+"s";

particle.style.opacity=Math.random();

particle.style.width=
(4+Math.random()*8)+"px";

particle.style.height=
particle.style.width;

particleContainer.appendChild(particle);

}

}

/*==================================================
            SCROLL TO TOP BUTTON
==================================================*/

const topButton=document.createElement("button");

topButton.id="topBtn";

topButton.innerHTML="⬆";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topButton.style.display="block";

}

else{

topButton.style.display="none";

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

/*==================================================
            BUTTON RIPPLE EFFECT
==================================================*/

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const size=Math.max(

this.clientWidth,

this.clientHeight

);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=

e.offsetX-size/2+"px";

ripple.style.top=

e.offsetY-size/2+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

/*==================================================
            IMAGE HOVER EFFECT
==================================================*/

document.querySelectorAll("img").forEach(image=>{

image.addEventListener("mouseenter",()=>{

image.style.transform="scale(1.05)";

});

image.addEventListener("mouseleave",()=>{

image.style.transform="scale(1)";

});

});

/*==================================================
            GREETING MESSAGE
==================================================*/

const hour=new Date().getHours();

let greeting="";

if(hour<12){

greeting="Good Morning 👋";

}

else if(hour<18){

greeting="Good Afternoon ☀";

}

else{

greeting="Good Evening 🌙";

}

console.log(greeting);

/*==================================================
                PAGE LOADED
==================================================*/

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});