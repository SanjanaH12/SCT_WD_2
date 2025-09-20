let timer;
let isRunning = false;
let elapsedTime = 0;
let startTime;

function updateDisplay() {
  let time = Date.now() - startTime + elapsedTime;
  let hrs = Math.floor(time / 3600000);
  let mins = Math.floor((time % 3600000) / 60000);
  let secs = Math.floor((time % 60000) / 1000);

  document.getElementById("display").textContent =
    `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function start() {
  if (!isRunning) {
    startTime = Date.now();
    timer = setInterval(updateDisplay, 1000);
    isRunning = true;
  }
}

function pause() {
  if (isRunning) {
    clearInterval(timer);
    elapsedTime += Date.now() - startTime;
    isRunning = false;
  }
}

function reset() {
  clearInterval(timer);
  isRunning = false;
  elapsedTime = 0;
  document.getElementById("display").textContent = "00:00:00";
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (isRunning) {
    let lapTime = document.getElementById("display").textContent;
    let lapList = document.getElementById("laps");
    let newLap = document.createElement("div");
    newLap.className = "lap";
    newLap.textContent = "Lap: " + lapTime;
    lapList.appendChild(newLap);
  }
}
