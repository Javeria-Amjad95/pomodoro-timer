const timerDisplay = document.getElementById("timerDisplay");
const modeBadge = document.getElementById("modeBadge");
const statusText = document.getElementById("statusText");
const timerCard = document.getElementById("timerCard");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const focusInput = document.getElementById("focusInput");
const breakInput = document.getElementById("breakInput");

const historyList = document.getElementById("historyList");
const alarmSound = document.getElementById("alarmSound");

let timer;
let isRunning = false;
let isPaused = false;
let isFocusMode = true;

let focusMinutes = 25;
let breakMinutes = 5;
let totalSeconds = focusMinutes * 60;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");

  const secs = (seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${mins}:${secs}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(totalSeconds);
}

function updateModeUI() {
  timerCard.classList.remove(
    "focus-mode",
    "break-mode",
    "paused-mode"
  );

  if (isPaused) {
    timerCard.classList.add("paused-mode");
  }

  if (isFocusMode) {
    timerCard.classList.add("focus-mode");
    modeBadge.textContent = "Focus Mode";
    statusText.textContent = "Stay focused and avoid distractions.";
  } else {
    timerCard.classList.add("break-mode");
    modeBadge.textContent = "Break Mode";
    statusText.textContent = "Relax and recharge for the next session.";
  }
}

function saveHistory(sessionMinutes) {
  const now = new Date();

  const entry = {
    duration: `${sessionMinutes}:00`,
    time: now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    })
  };

  const historyData = JSON.parse(localStorage.getItem("pomodoroHistory")) || {
    date: new Date().toDateString(),
    sessions: []
  };

  if (historyData.date !== new Date().toDateString()) {
    historyData.date = new Date().toDateString();
    historyData.sessions = [];
  }

  historyData.sessions.unshift(entry);

  localStorage.setItem(
    "pomodoroHistory",
    JSON.stringify(historyData)
  );

  renderHistory();
}

function renderHistory() {
  const historyData = JSON.parse(localStorage.getItem("pomodoroHistory"));

  historyList.innerHTML = "";

  if (!historyData) {
    historyList.innerHTML = `<li>No sessions completed today.</li>`;
    return;
  }

  if (historyData.date !== new Date().toDateString()) {
    localStorage.removeItem("pomodoroHistory");
    historyList.innerHTML = `<li>No sessions completed today.</li>`;
    return;
  }

  if (historyData.sessions.length === 0) {
    historyList.innerHTML = `<li>No sessions completed today.</li>`;
    return;
  }

  historyData.sessions.forEach((session) => {
    const li = document.createElement("li");
    li.className = "history-item";

    li.innerHTML = `
      <span>✓ ${session.duration} focus</span>
      <span class="history-time">${session.time}</span>
    `;

    historyList.appendChild(li);
  });
}

function switchMode() {
  alarmSound.play();

  if (isFocusMode) {
    saveHistory(focusMinutes);
    isFocusMode = false;
    totalSeconds = breakMinutes * 60;
  } else {
    isFocusMode = true;
    totalSeconds = focusMinutes * 60;
  }

  updateModeUI();
  updateDisplay();
}

function startTimer() {
  if (isRunning) return;

  focusMinutes = parseInt(focusInput.value);
  breakMinutes = parseInt(breakInput.value);

  if (!isPaused) {
    totalSeconds = isFocusMode
      ? focusMinutes * 60
      : breakMinutes * 60;
  }

  isRunning = true;
  isPaused = false;

  updateModeUI();

  timer = setInterval(() => {
    totalSeconds--;

    updateDisplay();

    if (totalSeconds <= 0) {
      clearInterval(timer);
      isRunning = false;
      switchMode();
      startTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
  isPaused = true;

  updateModeUI();
}

function resumeTimer() {
  if (!isPaused) return;

  startTimer();
}

function resetTimer() {
  clearInterval(timer);

  isRunning = false;
  isPaused = false;
  isFocusMode = true;

  focusMinutes = parseInt(focusInput.value);
  totalSeconds = focusMinutes * 60;

  updateModeUI();
  updateDisplay();
}

function clearHistory() {
  localStorage.removeItem("pomodoroHistory");
  renderHistory();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resumeBtn.addEventListener("click", resumeTimer);
resetBtn.addEventListener("click", resetTimer);
clearHistoryBtn.addEventListener("click", clearHistory);

focusInput.addEventListener("change", resetTimer);
breakInput.addEventListener("change", resetTimer);

updateDisplay();
updateModeUI();
renderHistory();