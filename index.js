console.log("hello Pomodoro");

const startButton = document.querySelector(".start-btn");
const pauseButton = document.querySelector(".pause-btn");
const resetButton = document.querySelector(".reset-btn");
const timeText = document.querySelector(".time");
const modeButton = document.querySelector(".mode");
const circle = document.querySelector(".circle");
const workColor = "#c56b53";
const breakColor = "#8fa58a";
const emptyColor = "#e8e3db";

const totalSeconds = 60;

const workTime = 60;

const breakTime = 60;

let seconds = 60;

let isWorkMode = true;

let timer;

function updateButton() {
  if (timer) {
    startButton.textContent = "RUNNING...";
  } else {
    startButton.textContent = "START";
  }
}

function updateMode() {
  if (isWorkMode) {
    modeButton.textContent = "WORK MODE";
    modeButton.style.background = "#f2d4cb";
    modeButton.style.color = "#c56b53";
  } else {
    modeButton.textContent = "BREAK MODE";
    modeButton.style.background = "#dbe5d8";
    modeButton.style.color = "#5f765c";
  }
}

function updateDisplay() {
  let minutes = Math.floor(seconds / 60);

  let remainingSeconds = seconds % 60;

  timeText.textContent = `${minutes.toString().padStart(2, "0")}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
  let progress = (seconds / totalSeconds) * 100;

  let activeColor;

  if (isWorkMode) {
    activeColor = workColor;
  } else {
    activeColor = breakColor;
  }
  circle.style.background = `conic-gradient(${activeColor} ${progress}%, ${emptyColor} ${progress}%)`;
}

startButton.addEventListener("click", function () {
  if (timer) {
    return;
  }

  timer = setInterval(function () {
    seconds--;

    updateDisplay();

    if (seconds <= 0) {
      clearInterval(timer);

      timer = null;

      isWorkMode = !isWorkMode;

      if (isWorkMode) {
        seconds = workTime;
      } else {
        seconds = breakTime;
      }
      updateMode();
      updateDisplay();
      updateButton();
    }
  }, 1000);
  updateButton();
});

pauseButton.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  updateButton();
});

resetButton.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;

  isWorkMode = true;
  seconds = workTime;

  updateMode();
  updateDisplay();
  updateButton();
});
updateMode();
updateButton();
updateDisplay();
