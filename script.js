function login() {
  const username = document.getElementById("username").value.trim();
  if (username) {
    localStorage.setItem("username", username);
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main-screen").style.display = "block";
    document.getElementById("welcome").textContent = username + "，歡迎回來！";
    loadFeed();
  }
}

function post() {
  const content = document.getElementById("postContent").value.trim();
  if (content) {
    const posts = JSON.parse(localStorage.getItem("posts") || "[]");
    const username = localStorage.getItem("username");
    posts.unshift({ user: username, text: content });
    localStorage.setItem("posts", JSON.stringify(posts));
    document.getElementById("postContent").value = "";
    loadFeed();
  }
}

function loadFeed() {
  const posts = JSON.parse(localStorage.getItem("posts") || "[]");
  const feed = document.getElementById("feed");
  feed.innerHTML = "";
  posts.forEach(p => {
    const div = document.createElement("div");
    div.innerHTML = "<strong>" + p.user + "</strong>: " + p.text;
    feed.appendChild(div);
  });
}

function openChat(username) {
  currentChatUser = username;
  document.getElementById("chat-title").textContent = "與 " + username + " 的對話";
  document.getElementById("chat-box").style.display = "block";
  loadChat(username);
}

function sendMessage() {
  const input = document.getElementById("chat-input");
  const message = input.value.trim();
  if (message && currentChatUser) {
    const key = "chat_" + localStorage.getItem("username") + "_" + currentChatUser;
    const keyReverse = "chat_" + currentChatUser + "_" + localStorage.getItem("username");
    const messages = JSON.parse(localStorage.getItem(key) || localStorage.getItem(keyReverse) || "[]");
    messages.push({ from: localStorage.getItem("username"), text: message });
    localStorage.setItem(key, JSON.stringify(messages));
    input.value = "";
    loadChat(currentChatUser);
  }
}

function loadChat(user) {
  const key = "chat_" + localStorage.getItem("username") + "_" + user;
  const keyReverse = "chat_" + user + "_" + localStorage.getItem("username");
  const messages = JSON.parse(localStorage.getItem(key) || localStorage.getItem(keyReverse) || "[]");
  const box = document.getElementById("chat-messages");
  box.innerHTML = "";
  messages.forEach(m => {
    const div = document.createElement("div");
    div.innerHTML = "<strong>" + m.from + "</strong>: " + m.text;
    box.appendChild(div);
  });
}

let currentChatUser = "";

window.onload = function() {
  const username = localStorage.getItem("username");
  if (username) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main-screen").style.display = "block";
    document.getElementById("welcome").textContent = username + "，歡迎回來！";
    loadFeed();
  }
};