
let tasks = [];

let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", function() {

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    input.value = "";

    displayTasks();
});


// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let div = document.createElement("div");

        div.className = "task";

        if (task.completed) {
            div.classList.add("completed");
        }

        let left = document.createElement("div");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            displayTasks();
        });

        let span = document.createElement("span");
        span.innerText = task.name;

        left.appendChild(checkbox);
        left.appendChild(span);

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "🗑";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(index, 1);
            displayTasks();
        });

        div.appendChild(left);
        div.appendChild(deleteBtn);

        taskList.appendChild(div);

    });

    updateCounter();
}


// Update Counters
function updateCounter() {

    document.getElementById("total").innerText =
        tasks.length;

    let count = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    document.getElementById("completed").innerText = count;
}
