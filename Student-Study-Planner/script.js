// Get the task form
const taskForm = document.getElementById("taskForm");

// Get the task list
const taskList = document.getElementById("taskList");
// Search tasks
const searchTask = document.getElementById("searchTask");
// Dashboard counters
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const upcomingExams = document.getElementById("upcomingExams");
function updateDashboard() {

    const allTasks = taskList.children.length;

    const completed = taskList.querySelectorAll(".btn-secondary").length;

    const pending = allTasks - completed;

    totalTasks.textContent = allTasks;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
        // Update study progress
    const progressBar = document.getElementById("progressBar");

    let progress = 0;

    if (allTasks > 0) {
        progress = Math.round((completed / allTasks) * 100);
    }

    progressBar.style.width = progress + "%";
    progressBar.textContent = progress + "%";
}

// When Add Task button is clicked
taskForm.addEventListener("submit", function(event) {

    // Stop page refresh
    event.preventDefault();

    // Get values from the form
    const taskName = document.getElementById("taskName").value;
    const subject = document.getElementById("subject").value;
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value;

    // Create task card
    const taskCard = document.createElement("div");

    taskCard.className = "card shadow-sm mb-3";

    taskCard.innerHTML = `
        <div class="card-body">

            <h5 class="card-title">${taskName}</h5>

            <p class="card-text">
                <strong>Subject:</strong> ${subject}
            </p>

            <p class="card-text">
                <strong>Due Date:</strong> ${dueDate}
            </p>

            <p class="card-text">
                <strong>Priority:</strong> ${priority}
            </p>

            <button class="btn btn-success btn-sm complete-btn">
    Mark as Completed
</button>
<button class="btn btn-danger btn-sm delete-btn">
    Delete
</button>

        </div>
    `;

    // Add task card to the webpage
    taskList.appendChild(taskCard);
    updateDashboard();
    // Mark task as completed
const completeButton = taskCard.querySelector(".complete-btn");

completeButton.addEventListener("click", function() {

    taskCard.classList.add("border-success");

    completeButton.textContent = "Completed ✅";
    completeButton.classList.remove("btn-success");
    completeButton.classList.add("btn-secondary");

    completeButton.disabled = true;

    updateDashboard();
});


// Delete task
const deleteButton = taskCard.querySelector(".delete-btn");

deleteButton.addEventListener("click", function() {

    taskCard.remove();

    updateDashboard();
});

    // Show success message
    alert("Task added successfully! ✅");

    // Clear the form
    taskForm.reset();
});
// Search functionality
searchTask.addEventListener("input", function() {

    const searchText = searchTask.value.toLowerCase();

    const allTasks = taskList.children;

    for (let task of allTasks) {

        const taskText = task.textContent.toLowerCase();

        if (taskText.includes(searchText)) {
            task.style.display = "block";
        } else {
            task.style.display = "none";
        }
    }
});
// Exam Schedule
const examForm = document.getElementById("examForm");
const examList = document.getElementById("examList");

examForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const examName = document.getElementById("examName").value;
    const examDate = document.getElementById("examDate").value;

    const examCard = document.createElement("div");

    examCard.className = "alert alert-info";

    examCard.innerHTML = `
        <strong>${examName}</strong>
        <br>
        Exam Date: ${examDate}
    `;

    examList.appendChild(examCard);
    upcomingExams.textContent = examList.children.length;

    alert("Exam added successfully! 📅");

    examForm.reset();
});