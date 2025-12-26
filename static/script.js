const chatbox = document.getElementById("chatbox");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

// Establish WebSocket connection to the Go backend
const socket = new WebSocket("ws://localhost:8080/ws");

socket.onopen = function (event) {
  console.log("WebSocket connection established!");
};

socket.onmessage = function (event) {
  const messageElement = document.createElement("div");
  messageElement.classList.add("message");
  messageElement.textContent = event.data;
  chatbox.appendChild(messageElement);
  chatbox.scrollTop = chatbox.scrollHeight; // Auto-scroll to bottom
};

socket.onclose = function (event) {
  console.log("WebSocket connection closed.");
};

socket.onerror = function (error) {
  console.error("WebSocket error:", error);
};

messageForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const message = messageInput.value;
  if (message) {
    socket.send(message); // Send message via WebSocket
    messageInput.value = "";
  }
});
