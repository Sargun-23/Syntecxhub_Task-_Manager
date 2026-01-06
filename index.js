let token = "";

// Fake login for demo (for submission)
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username && password) {
    token = "demo-jwt-token";
    document.getElementById("auth").style.display = "none";
    document.getElementById("tasks").style.display = "block";
    alert("Login successful");
  } else {
    alert("Enter username and password");
  }
}

// Add task
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value;

  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    ${taskText}
    <button onclick="this.parentElement.remove()">Delete</button>
  `;

  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}
