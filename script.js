// ==========================
// SELECTING HTML ELEMENTS
// ==========================
const nameInput = document.getElementById("nameInput");
const saveNameBtn = document.getElementById("saveNameBtn");
const nameSection = document.getElementById("nameSection");
const greeting = document.getElementById("greeting");

const progressFill=document.getElementById("progressFill");

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");
const totalCount = document.getElementById("totalCount");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const timer = document.getElementById("timer");
let timeLeft = 25 * 60;
let timerInterval = null;
// ==========================
// ADD TASK
// ==========================
function updateStats(){
const totalTasks = taskList.querySelectorAll("li").length;
const completedTasks = taskList.querySelectorAll(".completed").length
const pendingTasks = totalTasks - completedTasks;
completedCount.textContent = completedTasks;
pendingCount.textContent = pendingTasks;
totalCount.textContent = totalTasks;
}

function updateProgressBar(){
    const totalTasks = taskList.querySelectorAll("li").length;
    const completedTasks = taskList.querySelectorAll(".completed").length;
    let progress = 0;
    if (totalTasks > 0){
        progress = (completedTasks / totalTasks) * 100;
    }
    progressFill.style.width = progress + "%";
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
        task.classList.add("completed");
    } else {
        task.classList.remove("completed");
    }
updateStats();
updateProgressBar();
});

    const task = document.createElement("span");
    task.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.addEventListener("click", function () {
    li.remove();
    updateStats();
updateProgressBar();
});

    li.appendChild(checkbox);
    li.appendChild(task);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
    updateStats();
updateProgressBar();
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

saveNameBtn.addEventListener("click", saveName);
nameInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        saveName();
    }
});

startBtn.addEventListener("click", startTimer);
updateTimerDisplay();

pauseBtn.addEventListener("click", pauseTimer);
// ==========================
// SAVE NAME
// ==========================
function updateGreeting(userName) {
    const currentHour = new Date().getHours();
    let greetingMessage = "";
    let emoji = "";
    if (currentHour < 12) {
        greetingMessage = "Good Morning ";
        emoji = "☀️";
    }
    else if (currentHour < 18) {
        greetingMessage = "Good Afternoon ";
        emoji = "🌤️";
    }
    else {
        greetingMessage = "Good Evening ";
        emoji = "🌙";
    }
    greeting.textContent = `${greetingMessage}, ${userName} ${emoji}`;
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function saveName() {
    const userName = nameInput.value.trim();
    if (userName === "") {
        alert("Please enter your name!");
        return;
    }

    localStorage.setItem("userName", userName);
    updateGreeting(userName);
    nameSection.style.display = "none";
}
if(localStorage.getItem("userName")){
    updateGreeting(localStorage.getItem("userName"));
    nameSection.style.display = "none";
}

function startTimer() {
    if (timerInterval !== null) {
        return;
    }
    timerInterval = setInterval(function () {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft === 0) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }, 1000);
}
updateTimerDisplay();

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval=null;
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

resetBtn.addEventListener("click", resetTimer);

const savedName = localStorage.getItem("userName");
if (savedName) {
    updateGreeting(savedName);
}