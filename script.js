// 🌍 detect language for Next button
let lang = navigator.language || "en";

window.onload = function () {
  let btn = document.getElementById("nextBtn");
  if (lang.startsWith("ar")) {
    btn.innerText = "التالي";
  } else {
    btn.innerText = "Next";
  }
};

// 🌸 navigation
function goLogin() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("login").style.display = "block";
}

function enterApp() {
  document.getElementById("login").style.display = "none";
  document.getElementById("app").style.display = "block";
}

// 🔔 notifications
function requestNotif() {
  if (!("Notification" in window)) return;

  Notification.requestPermission().then(p => {
    if (p === "granted") {
      alert("Notifications enabled 🔔");
    }
  });
}

// 📦 tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ➕ add task
function addTask() {
  let text = document.getElementById("taskInput").value;
  let time = document.getElementById("taskTime").value;
  let file = document.getElementById("taskImage").files[0];

  if (!text) return;

  let reader = new FileReader();

  reader.onload = function () {
    tasks.push({
      text,
      time,
      img: reader.result
    });

    save();
    render();
    reminder(text, time);
  };

  if (file) reader.readAsDataURL(file);
  else {
    tasks.push({ text, time, img: null });
    save();
    render();
  }
}

// 📋 render tasks
function render() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${t.text}<br>
      ${t.time || ""}
      ${t.img ? `<img src="${t.img}" class="task-img">` : ""}
      <br>
      <button onclick="del(${i})">🗑️</button>
      <button onclick="edit(${i})">✏️</button>
    `;

    list.appendChild(li);
  });
}

// 🗑️ delete
function del(i) {
  tasks.splice(i, 1);
  save();
  render();
}

// ✏️ edit
function edit(i) {
  let newText = prompt("Edit task:", tasks[i].text);
  if (newText) {
    tasks[i].text = newText;
    save();
    render();
  }
}

// 💾 save
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ⏰ reminder
function reminder(text, time) {
  if (!time) return;

  let delay = new Date(time) - new Date();

  if (delay > 0) {
    setTimeout(() => {
      if (Notification.permission === "granted") {
        new Notification("⏰ Reminder", { body: text });
      }
    }, delay);
  }
}

// 🚀 init
render();