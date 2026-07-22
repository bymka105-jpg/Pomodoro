console.log("hello Pomodoro");
const startbutton = document.querySelector(".start-btn");
const pausebutton = document.querySelector(".pause-btn");
const resetbutton = document.querySelector(".reset-btn");
const timetext = document.querySelector(".time");
const modebutton = document.querySelector(".mode");
const circle = document.querySelector(".circle");

let seconds = 300;
let timer;

console.log(startbutton);

console.log(timetext);

console.log(circle);
timetext.textContent = "24:59";

startbutton.addEventListener("click", function () {
  timer = setInterval(function () {
    seconds--;
    console.log(seconds);
  }, 1000);
});
pausebutton.addEventListener("click", function () {
  console.log(" pause clicked");
});
resetbutton.addEventListener("click", function () {
  console.log("reset click");
});
