const form = document.querySelector("#chat-form");
const usernameInput = document.querySelector("#username");
const messageInput = document.querySelector("#message-input");
const sendButton = document.querySelector("#send-button");
const messages = document.querySelector("#messages");
const emptyState = document.querySelector("#empty-state");
const connectionIndicator = document.querySelector("#connection-indicator");
const connectionLabel = document.querySelector("#connection-label");

usernameInput.value = sessionStorage.getItem("chat-username") || "";

const socketProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
const socket = new WebSocket(`${socketProtocol}//${window.location.host}/ws`);

function setConnectionState(state, label) {
  connectionIndicator.className = `connection-indicator ${state}`;
  connectionLabel.textContent = label;
}

function addMessage(message, isOwnMessage = false) {
  emptyState?.remove();

  const article = document.createElement("article");
  article.className = `message${isOwnMessage ? " message-own" : ""}`;

  const meta = document.createElement("div");
  meta.className = "message-meta";

  const author = document.createElement("strong");
  author.textContent = message.username || "Guest";
  const time = document.createElement("time");
  const sentAt = new Date(message.sentAt || Date.now());
  time.dateTime = sentAt.toISOString();
  time.textContent = sentAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  meta.append(author, time);

  const body = document.createElement("p");
  body.className = "message-body";
  body.textContent = message.text;
  article.append(meta, body);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
}

socket.addEventListener("open", () => {
  setConnectionState("connected", "Connected");
  sendButton.disabled = false;
});

socket.addEventListener("close", () => {
  setConnectionState("disconnected", "Disconnected");
  sendButton.disabled = true;
});

socket.addEventListener("error", () => {
  setConnectionState("disconnected", "Connection error");
});

socket.addEventListener("message", (event) => {
  let message;
  try {
    message = JSON.parse(event.data);
  } catch {
    message = { username: "Guest", text: event.data };
  }

  if (typeof message.text === "string" && message.text.trim()) {
    addMessage(message);
  }
});

usernameInput.addEventListener("input", () => {
  sessionStorage.setItem("chat-username", usernameInput.value);
});

messageInput.addEventListener("input", () => {
  messageInput.style.height = "auto";
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 120)}px`;
});

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  const username = usernameInput.value.trim();
  if (!text || !username || socket.readyState !== WebSocket.OPEN) {
    return;
  }

  const message = { username, text, sentAt: new Date().toISOString() };
  socket.send(JSON.stringify(message));
  addMessage(message, true);
  messageInput.value = "";
  messageInput.style.height = "auto";
  messageInput.focus();
});