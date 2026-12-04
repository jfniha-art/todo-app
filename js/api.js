// api.js: talks to the API. Nothing else.
// (No "document" in this file.)

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTodos() {
  const response = await fetch(API_URL);

  // fetch does not throw on 404/500, so we check by hand
  if (!response.ok) {
    throw new Error("Server responded with status " + response.status);
  }

  return response.json(); // array of { userId, id, title, completed }
}