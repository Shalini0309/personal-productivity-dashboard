// =============== THEME TOGGLE ===============
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

// =============== TO-DO LIST ===============
const todoInput = document.getElementById("todo-input");
const addTaskBtn = document.getElementById("add-task");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${task} <button onclick="deleteTask(${index})">❌</button>`;
    todoList.appendChild(li);
  });
}

addTaskBtn.addEventListener("click", () => {
  if (todoInput.value.trim() === "") return;
  todos.push(todoInput.value.trim());
  localStorage.setItem("todos", JSON.stringify(todos));
  todoInput.value = "";
  renderTodos();
});

function deleteTask(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}
renderTodos();

// =============== NOTES ===============
const noteInput = document.getElementById("note-input");
const saveNoteBtn = document.getElementById("save-note");
const savedNotes = document.getElementById("saved-notes");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function renderNotes() {
  savedNotes.innerHTML = "";
  notes.forEach((n, i) => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `<p>${n}</p><button onclick="deleteNote(${i})">🗑️</button>`;
    savedNotes.appendChild(div);
  });
}

saveNoteBtn.addEventListener("click", () => {
  if (noteInput.value.trim() === "") return;
  notes.push(noteInput.value.trim());
  localStorage.setItem("notes", JSON.stringify(notes));
  noteInput.value = "";
  renderNotes();
});

function deleteNote(i) {
  notes.splice(i, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}
renderNotes();

// =============== POMODORO TIMER ===============
let timerDisplay = document.getElementById("timer-display");
let startBtn = document.getElementById("start-timer");
let resetBtn = document.getElementById("reset-timer");

let timer;
let timeLeft = 25 * 60;

function updateDisplay() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  timerDisplay.textContent = `${mins}:${secs.toString().padStart(2, "0")}`;
}

startBtn.addEventListener("click", () => {
  if (timer) return;
  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      alert("Pomodoro Complete! 🎉");
    }
  }, 1000);
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  timeLeft = 25 * 60;
  updateDisplay();
});
updateDisplay();

// =============== DAILY GOALS ===============
const goalInput = document.getElementById("goal-input");
const addGoalBtn = document.getElementById("add-goal");
const goalList = document.getElementById("goal-list");

let goals = JSON.parse(localStorage.getItem("goals")) || [];

function renderGoals() {
  goalList.innerHTML = "";
  goals.forEach((g, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${g} <button onclick="deleteGoal(${i})">✅</button>`;
    goalList.appendChild(li);
  });
}

addGoalBtn.addEventListener("click", () => {
  if (goalInput.value.trim() === "") return;
  goals.push(goalInput.value.trim());
  localStorage.setItem("goals", JSON.stringify(goals));
  goalInput.value = "";
  renderGoals();
});

function deleteGoal(i) {
  goals.splice(i, 1);
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
}
renderGoals();

// =============== QUOTE OF THE DAY ===============
const quoteEl = document.getElementById("quote");
fetch("https://api.quotable.io/random")
  .then(res => res.json())
  .then(data => quoteEl.textContent = `"${data.content}" — ${data.author}`)
  .catch(() => quoteEl.textContent = "Stay positive and keep growing!");
