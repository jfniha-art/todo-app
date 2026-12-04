// main.js: the only file that connects api.js and ui.js.

import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showFormMessage,
  clearInput,
  renderTodos,
  onAdd,
  onListClick,
} from "./ui.js";

// The data lives here, in memory. A refresh reloads it from the API.
let todos = [];

/* ---------- Load tasks ---------- */

async function loadTodos() {
  showLoading();
  try {
    todos = await fetchTodos();
    renderTodos(todos);
  } catch (error) {
    console.error(error); // technical detail only for the Console
    showError("Could not load your tasks. Check your internet and try again.");
  }
}

/* ---------- Add ---------- */

function addTodo(rawTitle) {
  const title = rawTitle.trim();

  if (title === "") {
    showFormMessage("Please write a task before adding it.");
    return;
  }

  showFormMessage("");

  const nextId = Math.max(0, ...todos.map((todo) => todo.id)) + 1;
  todos.push({ id: nextId, title: title, completed: false });

  clearInput();
  renderTodos(todos); // change the data, then draw again
}

/* ---------- Complete / delete ---------- */

function handleListAction(action, id) {
  if (action === "toggle") {
    const todo = todos.find((item) => item.id === id);
    todo.completed = !todo.completed;
  }

  if (action === "delete") {
    todos = todos.filter((item) => item.id !== id);
  }

  renderTodos(todos); // draw again after every change
}

/* ---------- Start ---------- */

onAdd(addTodo);
onListClick(handleListAction);
loadTodos();