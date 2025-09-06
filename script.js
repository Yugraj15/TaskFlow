const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

// Get the input and display elements for the timer (including hours)
const hoursInput = document.getElementById("hours-input");
const minutesInput = document.getElementById("minutes-input");
const hoursDisplay = document.getElementById("hours");
const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");

let totalSeconds = 0;
let timer;
let isPaused = true;

// --- To-Do List Functionality ---
function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; 
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();

// --- Pomodoro Timer Functionality ---
// Function to calculate the total time in seconds from both inputs
function calculateTotalSeconds() {
    const hours = parseInt(hoursInput.value, 10) || 0;
    const minutes = parseInt(minutesInput.value, 10) || 0;
    return (hours * 3600) + (minutes * 60);
}

// Function to update the timer display (hh:mm:ss)
function updateTimer() {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    hoursDisplay.textContent = hours < 10 ? "0" + hours : hours;
    minutesDisplay.textContent = minutes < 10 ? "0" + minutes : minutes;
    secondsDisplay.textContent = seconds < 10 ? "0" + seconds : seconds;
}

// Function to start the timer
function startTimer() {
    if (isPaused) {
        if (totalSeconds <= 0) {
            totalSeconds = calculateTotalSeconds();
        }
        
        if (totalSeconds <= 0) {
            alert("Please set a time greater than zero.");
            return;
        }

        isPaused = false;
        timer = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(timer);
                alert("Time's up! Take a break.");
                isPaused = true;
                totalSeconds = calculateTotalSeconds();
                updateTimer();
            } else {
                totalSeconds--;
                updateTimer();
            }
        }, 1000);
    }
}

// Function to pause the timer
function pauseTimer() {
    clearInterval(timer);
    isPaused = true;
}

// Function to reset the timer
function resetTimer() {
    clearInterval(timer);
    isPaused = true;
    totalSeconds = calculateTotalSeconds();
    updateTimer();
}

// Initial update to display the default time
updateTimer();

// Event Listeners for Timer Buttons
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);