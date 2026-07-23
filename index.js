// ================================
// POMODORO TIMER
// ================================

// HTML дээрх элементүүдийг авч байна.
const startButton = document.querySelector(".start-btn");
const pauseButton = document.querySelector(".pause-btn");
const resetButton = document.querySelector(".reset-btn");
const timeText = document.querySelector(".time");
const modeButton = document.querySelector(".mode");
const circle = document.querySelector(".circle");

// Өнгөнүүд
const workColor = "#c56b53";
const breakColor = "#8fa58a";
const emptyColor = "#e8e3db";

// ================================
// TIMER SETTINGS
// ================================

// 1 минут = 60 секунд
// Дараа нь 25*60 болгож болно.
const workTime = 60;
const breakTime = 60;

// Circle хэдэн секундийг 100% гэж үзэх вэ.
let totalSeconds = workTime;

// Одоогийн үлдсэн секунд
let seconds = workTime;

// Эхлэхдээ Work Mode
let isWorkMode = true;

// setInterval-ийн ID хадгална.
let timer = null;

// ==================================
// BUTTON TEXT UPDATE
// ==================================

function updateButton() {
  if (timer) {
    // Timer ажиллаж байвал
    startButton.textContent = "RUNNING...";
  } else {
    // Timer зогссон бол
    startButton.textContent = "START";
  }

  // Timer ажиллаж байхад Start дахиж дарахгүй.
  startButton.disabled = timer !== null;

  // Timer зогссон үед Pause дарах шаардлагагүй.
  pauseButton.disabled = timer === null;
}

// ==================================
// MODE UPDATE
// ==================================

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

// ==================================
// UPDATE TIME + CIRCLE
// ==================================

function updateDisplay() {
  // 125 секунд байвал
  // Math.floor(125 / 60) = 2 минут

  let minutes = Math.floor(seconds / 60);

  // 125 % 60 = 5 секунд

  let remainingSeconds = seconds % 60;

  // 2 → "02"
  // 5 → "05"

  timeText.textContent = `${minutes.toString().padStart(2, "0")}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;

  // Circle хэдэн хувь үлдсэнийг бодож байна.

  let progress = (seconds / totalSeconds) * 100;

  let activeColor;

  if (isWorkMode) {
    activeColor = workColor;
  } else {
    activeColor = breakColor;
  }

  // Circle-ийн өнгийг өөрчилж байна.

  circle.style.background = `conic-gradient(${activeColor} ${progress}%,
    ${emptyColor} ${progress}%)`;
}

// ==================================
// TIMER START
// ==================================

function startTimer() {
  // Timer аль хэдийн ажиллаж байвал
  // дахиж эхлүүлэхгүй.

  if (timer) {
    return;
  }

  // 1 секунд тутам ажиллана.

  timer = setInterval(function () {
    // 1 секунд хасна.

    seconds--;

    // Дэлгэцийг шинэчилнэ.

    updateDisplay();

    // Timer дууссан эсэх

    if (seconds <= 0) {
      // Timer зогсооно.

      clearInterval(timer);

      timer = null;

      // Work -> Break
      // Break -> Work

      isWorkMode = !isWorkMode;

      if (isWorkMode) {
        seconds = workTime;

        totalSeconds = workTime;
      } else {
        seconds = breakTime;

        totalSeconds = breakTime;
      }

      // UI шинэчилнэ.

      updateMode();

      updateDisplay();

      updateButton();

      // Дараагийн mode автоматаар эхэлнэ.

      startTimer();

      return;
    }

    updateButton();
  }, 1000);
}

// ==================================
// START BUTTON
// ==================================

startButton.addEventListener("click", function () {
  startTimer();
});

// ==================================
// PAUSE BUTTON
// ==================================

pauseButton.addEventListener("click", function () {
  clearInterval(timer);

  timer = null;

  updateButton();
});

// ==================================
// RESET BUTTON
// ==================================

resetButton.addEventListener("click", function () {
  clearInterval(timer);

  timer = null;

  // Эхний төлөв рүү буцаана.

  isWorkMode = true;

  seconds = workTime;

  totalSeconds = workTime;

  updateMode();

  updateDisplay();

  updateButton();
});

// ==================================
// APP START
// ==================================

// Хуудас ачаалагдахад
// UI-г зөв харагдуулна.

updateMode();

updateDisplay();

updateButton();
