function changeText() {
  var replaceText = document.getElementsByClassName("mini-text");
  replaceText[0].innerHTML = "Scroll to see";
  document.getElementById("icon-up").style.display = "none";
  document.getElementById("icon-down").style.display = "block";
}

var btnSubmit = document.querySelector(".submit");
var modal = document.querySelector(".modal-container");

if (btnSubmit) {
  btnSubmit.addEventListener("click", () => {
    modal.classList.add("show");
    const next = document.querySelector(".next");
    next.setAttribute(
      "value",
      "https://cobee-the-junior-programmer.netlify.app/contact.html",
    );
  });
}


// Slider

var slides = document.querySelectorAll(".slide");
var buttons = document.querySelectorAll(".slider-btn");

let currentSlide = 1;

// Manual image slider

var manaulNav = function (manual) {
  slides.forEach(function (slide) {
    slide.classList.remove("active");
  });

  buttons.forEach(function (btn) {
    btn.classList.remove("active");
  });

  slides[manual].classList.add("active");
  buttons[manual].classList.add("active");
};

buttons.forEach(function (item,index)
{
  item.addEventListener("click", function ()
  {
    manaulNav(index);
    currentSlide = index;
  })
})
var codingProjects = document.querySelectorAll(".project");
codingProjects.forEach((project,i )=> {
 project.dataset.aos = "fade-down"
 project.dataset.aosDuration= 2500;
 project.dataset.aosDelay = i * 300;
 });
 var repeat = function(activeClass) {
 let active = document.
 getElementsByClassName("active");
 let i = 1;
 var repeater = function() {
 setTimeout(function() {
 [...active].forEach(function(activeSlide) {
 activeSlide.classList.remove("active");
 });
 slides[i].classList.add("active");
 buttons[i].classList.add("active");
 i++
 if(slides.length == i) {
 i = 0;
 }
 if(i >= slides.length) {
 return;
 }
 repeater();
 }, 2700);
 }
 repeater();
}
repeat();
 AOS.init();