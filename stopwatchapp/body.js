let timer;
let isRunning = false;
let hours = 0, minutes = 0, seconds = 0;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("start").addEventListener("click", () => {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(runTimer, 1000);
    }
});

document.getElementById("pause").addEventListener("click", () => {
    isRunning = false;
    clearInterval(timer);
});

document.getElementById("reset").addEventListener("click", () => {
    isRunning = false;
    clearInterval(timer);
    hours = minutes = seconds = 0;
    displayTime();
    laps.innerHTML = "";
});
                       
document.getElementById("lap").addEventListener("click", () => {
    if (isRunning) {
        const li = document.createElement("li");
        li.textContent = display.textContent;
        laps.appendChild(li);
    }
});

function runTimer() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }
    displayTime();
}

function displayTime() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    display.textContent = `${h}:${m}:${s}`;
}
