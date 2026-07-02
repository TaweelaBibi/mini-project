const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapList = document.getElementById("lapList");

let hours = 0;
let minutes = 0;
let seconds = 0;

let timer = null;
let lapCount = 1;

// Display Update Function
function updateDisplay() {
    display.innerText =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// Start Button
startBtn.addEventListener("click", function () {

    // Agar timer pehle se chal raha hai to dobara start na ho
    if (timer !== null) {
        return;
    }

    timer = setInterval(function () {

        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 1000);

});

// Stop Button
stopBtn.addEventListener("click", function () {

    clearInterval(timer);
    timer = null;

});

// Reset Button
resetBtn.addEventListener("click", function () {

    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    lapCount = 1;

    updateDisplay();

    lapList.innerHTML = "";

});

// Lap Button
lapBtn.addEventListener("click", function () {

    // Agar timer start nahi hua to lap save na ho
    if (timer === null) {
        alert("Please start the stopwatch first!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span>${display.innerText}</span>
    `;

    lapList.appendChild(li);

    lapCount++;

});

// Initial Display
updateDisplay();