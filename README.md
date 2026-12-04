# To-Do App

A to-do list built with HTML, CSS and plain JavaScript. It loads tasks from a public API and lets the user add, complete and delete tasks. Changes stay in memory only, so a refresh reloads from the API.

**API used:** https://jsonplaceholder.typicode.com/todos?_limit=10

**What each JS file does:**
- `js/api.js` fetches the tasks from the API and nothing else.
- `js/ui.js` builds and updates the HTML and nothing else.
- `js/main.js` holds the data and is the only file that connects api.js and ui.js.

**How to run:** open the folder in VS Code and start Live Server (ES modules do not work on file://).