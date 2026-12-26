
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
            deleteButton
        );

        list.appendChild(card);
    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name =
        document.getElementById("medicineName").value.trim();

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
