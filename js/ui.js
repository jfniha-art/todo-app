// ui.js: builds and updates the HTML. Nothing else.
// (No "fetch" in this file.)

const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const formMessage = document.querySelector("#form-message");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const list = document.querySelector("#todo-list");

/* ---------- Status messages: loading / error / empty ---------- */

function setStatus(message, isError = false) {
  status.textContent = message;
  status.className = isError ? "status error" : "status";
}

function clearList() {
  list.replaceChildren();
  count.textContent = "";
}

export function showLoading() {
  clearList();
  setStatus("Loading tasks...");
}

export function showError(message) {
  clearList();
  setStatus(message, true);
}

/* ---------- Form helpers ---------- */

export function showFormMessage(message) {
  formMessage.textContent = message;
}

export function clearInput() {
  input.value = "";
  input.focus();
}

/* ---------- Draw the list from data ---------- */

export function renderTodos(todos) {
  list.replaceChildren(); // remove old items, then rebuild from data

  if (todos.length === 0) {
    count.textContent = "";
    setStatus("No tasks yet. Add your first one above.");
    return;
  }

  setStatus(""); // hide status when there is data

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = todo.id;
    if (todo.completed) li.classList.add("completed");

    const checkBtn = document.createElement("button");
    checkBtn.className = "check-btn";
    checkBtn.textContent = "✔";
    checkBtn.setAttribute("aria-label", "Mark complete");

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title; // textContent is safe (no HTML injection)

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Delete task");

    li.append(checkBtn, title, deleteBtn);
    list.append(li);
  });

  const done = todos.filter((todo) => todo.completed).length;
  count.textContent = done + " of " + todos.length + " completed";
}

/* ---------- Listen for user actions, then tell main.js ---------- */

export function onAdd(handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading
    handler(input.value);
  });
}

export function onListClick(handler) {
  // One listener on the <ul> handles every button inside it
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const id = Number(button.closest("li").dataset.id);

    if (button.classList.contains("check-btn")) handler("toggle", id);
    if (button.classList.contains("delete-btn")) handler("delete", id);
  });
}