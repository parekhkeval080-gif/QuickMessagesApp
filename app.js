let messages = [];

// Load saved messages
window.onload = function () {
  let saved = localStorage.getItem("messages");

  if (saved) {
    messages = JSON.parse(saved);
    messages.forEach(msg => displayMessage(msg));
  }
};

function addMessage() {
  let input = document.getElementById("messageInput");
  let category = document.getElementById("categorySelect").value;

  let text = input.value.trim();

  if (text === "") return;

  let messageObj = {
    text: text,
    category: category
  };

  messages.push(messageObj);
  saveMessages();

  displayMessage(messageObj);

  input.value = "";
}

function displayMessage(msg) {
  let li = document.createElement("li");
  li.classList.add("fade");

  // store category inside element (IMPORTANT)
  li.setAttribute("data-category", msg.category);

  li.innerHTML = `
    <span><b>[${msg.category}]</b> ${msg.text}</span>
    <div>
  <button onclick="copyText(this)">Copy</button>
  <button onclick="toggleFavorite(this)">⭐</button>
  <button onclick="sendWhatsApp(this)">WhatsApp</button>
  <button onclick="deleteMessage(this)">Delete</button>
</div>


  document.getElementById("messageList").appendChild(li);
}


function copyText(btn) {
  let text = btn.parentElement.parentElement.querySelector("span").innerText;
  navigator.clipboard.writeText(text);
  alert("Copied!");
}

function deleteMessage(btn) {
  let fullText = btn.parentElement.parentElement.querySelector("span").innerText;

  messages = messages.filter(m => {
    let combined = `[${m.category}] ${m.text}`;
    return combined !== fullText;
  });

  saveMessages();

  btn.parentElement.parentElement.remove();
}

function saveMessages() {
  localStorage.setItem("messages", JSON.stringify(messages));
}

function searchMessages() {

    <select id="filterSelect" onchange="filterMessages()">
  <option value="All">All</option>
  <option value="General">General</option>
  <option value="School">School</option>
  <option value="Friends">Friends</option>
  <option value="Work">Work</option>
</select>

  let input = document.getElementById("searchInput").value.toLowerCase();
  let list = document.getElementById("messageList");
  let items = list.getElementsByTagName("li");

  for (let i = 0; i < items.length; i++) {
    let text = items[i].innerText.toLowerCase();

    if (text.includes(input)) {
      items[i].style.display = "";
    } else {
      items[i].style.display = "none";
    }
  }
}

function filterMessages() {
  let filter = document.getElementById("filterSelect").value;
  let items = document.getElementById("messageList").getElementsByTagName("li");

  for (let i = 0; i < items.length; i++) {
    let category = items[i].getAttribute("data-category");

    if (filter === "All" || filter === category) {
      items[i].style.display = "";
    } else {
      items[i].style.display = "none";
    }
  }
}

function sendWhatsApp(btn) {
  let text = btn.parentElement.parentElement.querySelector("span").innerText;

  let phone = ""; // optional: you can add number later
  let url = "https://wa.me/?text=" + encodeURIComponent(text);

  window.open(url, "_blank");
}

  function toggleFavorite(btn) {
  let li = btn.parentElement.parentElement;
  li.classList.toggle("favorite");

  btn.style.color = li.classList.contains("favorite") ? "gold" : "black";
}