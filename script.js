
const form = document.getElementById("reminderForm");
const list = document.getElementById("reminderList");

let reminders = JSON.parse(
    localStorage.getItem("medicineReminders") || "[]"
);

function saveReminders() {
    localStorage.setItem(
        "medicineReminders",
        JSON.stringify(reminders)
    );
}

function updateDashboard() {
    document.getElementById("totalCount").textContent =
        reminders.length;

    document.getElementById("completedCount").textContent =
        reminders.filter(r => r.completed).length;

    document.getElementById("upcomingCount").textContent =
        reminders.filter(r => !r.completed).length;

    const today = new Date().toISOString().slice(0, 10);

    document.getElementById("activeCount").textContent =
        reminders.filter(r =>
            r.start <= today && r.end >= today
        ).length;
}

function displayReminders() {
    list.replaceChildren();

    if (reminders.length === 0) {
        list.textContent = "No reminders added yet.";
    }

    reminders.forEach(function(reminder) {
        const card = document.createElement("div");
        card.className = "reminder-item";

        if (reminder.completed) {
            card.classList.add("completed");
        }

        const title = document.createElement("h3");
        title.textContent = reminder.name;

        const details = document.createElement("p");
        details.textContent =
            "Time: " + reminder.time +
                  " | Dosage: " + (reminder.dosage || "-") +
            " | Start: " + reminder.start +
            " | End: " + reminder.end;

        const status = document.createElement("p");
        status.textContent = reminder.completed
            ? "Status: Completed"
            : "Status: Upcoming";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = reminder.completed
            ? "Undo"
            : "Mark Completed";

        completeButton.addEventListener("click", function() {
            reminder.completed = !reminder.completed;
            saveReminders();
            displayReminders();
        });

const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.className = "edit-btn";
editButton.addEventListener("click", function() {
reminder.name = prompt("Medicine Name", reminder.name);
reminder.dosage = prompt("Dosage", reminder.dosage);
reminder.time = prompt("Time", reminder.time);
saveReminders();
displayReminders();
});
const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            reminders = reminders.filter(
                item => item.id !== reminder.id
            );

            saveReminders();
            displayReminders();
        });

        card.append(
            title,
            details,
            status,
            completeButton,
            editButton,
            deleteButton
        );
            const snoozeButton = document.createElement("button");
    snoozeButton.textContent = "Snooze 5 min";
    snoozeButton.className = "snooze-btn";
    snoozeButton.addEventListener("click", function() {
      const parts = reminder.time.split(":");
      const date = new Date();
      date.setHours(Number(parts[0]), Number(parts[1]) + 5, 0, 0);
      reminder.time =
        String(date.getHours()).padStart(2, "0") + ":" +
        String(date.getMinutes()).padStart(2, "0");
      reminder.completed = false;
      saveReminders();
      displayReminders();
      alert("Snoozed. New time: " + reminder.time);
    });
    card.insertBefore(snoozeButton, deleteButton);

        list.appendChild(card);
    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name =
        document.getElementById("medicineName").value.trim();
          const dosage =
    document.getElementById("medicineDosage").value.trim();

    const time =
        document.getElementById("medicineTime").value;

    const start =
        document.getElementById("startDate").value;

    const end =
        document.getElementById("endDate").value;

    if (end < start) {
        alert("End date cannot be before start date.");
        return;
    }

    const newReminder = {
        id: Date.now(),
        name: name,
        time: time,
            dosage: dosage,
        start: start,
        end: end,
        completed: false
    };

    reminders.push(newReminder);

    saveReminders();
    displayReminders();

    form.reset();

    alert("Reminder added successfully!");
});

displayReminders();

function showCalendar(){
    const grid=document.getElementById("calendarGrid")
    grid.innerHTML="";
    const now=new Date();
    const year=now.getFullYear();
const month=now.getMonth();
const days=new Date(year,month+1,0).getDate();
for(let d=1;d<=days;d++){
    const box=document.createElement("div");
box.className="cal-day";
box.textContent=d;
if(d===now.getDate())box.classList.add("today");
grid.appendChild(box);
}
}
showCalendar();

// Medicine time notification
if ("Notification" in window && Notification.permission === "default") {
  document.addEventListener("click", function askPermission() {
    Notification.requestPermission();
    document.removeEventListener("click", askPermission);
  });
}

const notifiedReminders = new Set();

function checkMedicineTime() {
  const now = new Date();
  const currentTime =
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0");
  const today = now.toISOString().slice(0, 10);

  reminders.forEach(function (r) {
    const medicineName = r.medicineName || r.name || r.medicine || "Medicine";
    const medicineTime = r.reminderTime || r.time || "";
    const isCompleted = r.completed || r.status === "Completed";
    const key = today + "-" + medicineTime + "-" + medicineName;
    const isInRange = (!r.start || r.start <= today) && (!r.end || r.end >= today);

    if (medicineTime === currentTime && !isCompleted && !notifiedReminders.has(key) && isInRange) {
      notifiedReminders.add(key);
      const message = "Time to take " + medicineName;

      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Medicine Reminder", { body: message });
      }
      playBeep();
      alert(message);
    }
  });
}

setInterval(checkMedicineTime, 20000);
checkMedicineTime();

function playBeep() {
    const audio = new AudioContext();
    audio.resume();
  const beep = audio.createOscillator();
  beep.frequency.value = 880;
  beep.connect(audio.destination);
  beep.start();
  beep.stop(audio.currentTime + 1);
}
function showDashboard(user) {
  document.getElementById("welcomePage").style.display = "none";
  document.getElementById("dashboardPage").style.display = "";
  document.getElementById("userBar").style.display = "block";
  document.getElementById("helloText").textContent = "Hello " + user.name + " 👋 ";
}
function showWelcome() {
  document.getElementById("welcomePage").style.display = "flex";
  document.getElementById("dashboardPage").style.display = "none";
  document.getElementById("userBar").style.display = "none";
}
document.getElementById("continueBtn").addEventListener("click", function () {
  const user = {
    name: document.getElementById("userName").value.trim(),
    email: document.getElementById("userEmail").value.trim(),
    phone: document.getElementById("userPhone").value.trim()
  };
  if (!user.name || !user.email || !user.phone) {
    alert("Please fill Name, Email and Phone Number");
    return;
  }
  localStorage.setItem("smrUser", JSON.stringify(user));
  showDashboard(user);
});
document.getElementById("logoutBtn").addEventListener("click", function () {
  localStorage.removeItem("smrUser");
  showWelcome();
});
const savedUser = localStorage.getItem("smrUser");
if (savedUser) {
  showDashboard(JSON.parse(savedUser));
} else {
  showWelcome();
}