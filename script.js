const form = document.getElementById("medicine-form");
const nameInput = document.getElementById("name");
const timeInput = document.getElementById("time");
const reminderList = document.getElementById("reminder-list");
const emptyState = document.getElementById("empty-state");

const STORAGE_KEY = "medicine-reminders";
let reminders = loadReminders();
let lastAlertKey = "";

function loadReminders() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveReminders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
}

function renderReminders() {
  reminderList.innerHTML = "";
  emptyState.style.display = reminders.length ? "none" : "block";

  reminders.forEach((reminder, index) => {
    const item = document.createElement("li");
    item.className = "reminder-item";

    const text = document.createElement("span");
    text.textContent = `${reminder.name} at ${reminder.time}`;

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "Delete";
    removeBtn.addEventListener("click", () => {
      reminders.splice(index, 1);
      saveReminders();
      renderReminders();
    });

    item.appendChild(text);
    item.appendChild(removeBtn);
    reminderList.appendChild(item);
  });
}

function checkReminders() {
  const now = new Date();
  const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  reminders.forEach((reminder) => {
    const alertKey = `${current}-${reminder.name}-${reminder.time}`;

    if (reminder.time === current && lastAlertKey !== alertKey) {
      lastAlertKey = alertKey;
      alert(`Time to take: ${reminder.name} (${reminder.time})`);
    }
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const time = timeInput.value;

  if (!name || !time) {
    return;
  }

  reminders.push({ name, time });
  saveReminders();
  renderReminders();
  form.reset();
  nameInput.focus();
});

renderReminders();
checkReminders();
setInterval(checkReminders, 1000);
