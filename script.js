const chatBox = document.getElementById("chat-box");
const usernameInput = document.getElementById("username");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("send");

let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

function renderMessages() {
  chatBox.innerHTML = "";
  messages.forEach(msg => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.classList.add(msg.user === usernameInput.value.trim() ? "me" : "other");
    div.innerHTML = `<strong>${msg.user}:</strong> ${msg.text}`;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const user = usernameInput.value.trim();
  const text = messageInput.value.trim();
  if (!user || !text) return alert("Escribe tu nombre y un mensaje");

  const newMsg = { user, text, time: new Date().toLocaleTimeString() };
  messages.push(newMsg);
  localStorage.setItem("chatMessages", JSON.stringify(messages));
  messageInput.value = "";
  renderMessages();
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

renderMessages();
