/* Typing Effect */

const textArray = [
  "Data Analyst",
  "AI/ML Enthusiast",
  "Frontend Developer"
];

let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function type(){
  if(charIndex < textArray[index].length){
    typingElement.textContent += textArray[index].charAt(charIndex);
    charIndex++;
    setTimeout(type,100);
  }else{
    setTimeout(erase,1500);
  }
}

function erase(){
  if(charIndex > 0){
    typingElement.textContent =
      textArray[index].substring(0,charIndex-1);
    charIndex--;
    setTimeout(erase,50);
  }else{
    index = (index+1)%textArray.length;
    setTimeout(type,500);
  }
}

document.addEventListener("DOMContentLoaded",type);


/* Scroll Animation */

const elements = document.querySelectorAll(".animate");

function showOnScroll(){
  elements.forEach(el=>{
    const position = el.getBoundingClientRect().top;
    if(position < window.innerHeight - 100){
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll",showOnScroll);
showOnScroll();
// Scroll Progress Bar
window.onscroll = function(){
  let winScroll = document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight -
               document.documentElement.clientHeight;
  let scrolled = (winScroll / height) * 100;
  document.getElementById("progress-bar").style.width = scrolled + "%";
};

// Particles
particlesJS("particles-js", {
  particles:{
    number:{value:80},
    color:{value:"#ffffff"},
    shape:{type:"circle"},
    opacity:{value:0.3},
    size:{value:3},
    line_linked:{
      enable:true,
      distance:150,
      color:"#ffffff",
      opacity:0.2
    },
    move:{enable:true,speed:2}
  }
});

// 3D Tilt
VanillaTilt.init(document.querySelectorAll(".tilt"),{
  max:15,
  speed:400,
  glare:true,
  "max-glare":0.3
});

/* COUNTER ANIMATION */
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  counter.innerText = "0";

  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const c = +counter.innerText;
    const increment = target / 100;

    if(c < target){
      counter.innerText = Math.ceil(c + increment);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});

/* DARK MODE TOGGLE */
document.getElementById("theme-toggle").addEventListener("click",()=>{
  document.body.classList.toggle("dark-mode");
});