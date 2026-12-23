var defaultTasks = [
    {
        id: 1,
        title: "Design Homepage Layout",
        description: "Create wireframes and mockups for the new Homepage.",
        priority: "High Priority",
        category: "Design",
        status: "todo",
        due: "Dec 30, 2026"
    },
    {
        id: 2,
        title: "Setup Database Schema",
        description: "Define tables and relationships for user data.",
        priority: "Medium Priority",
        category: "Development",
        status: "todo",
        due: "Jan 04, 2027"
    },
    {
        id: 3,
        title: "Research Competitor Features",
        description: "Analyse contents and features of the top competitors.",
        priority: "Low Priority",
        category: "Marketing",
        status: "todo",
        due: "Jan 11, 2027"
    },
    {
        id: 4,
        title: "Develop User Authentication",
        description: "Implement login, register, password and reset.",
        priority: "High Priority",
        category: "Development",
        status: "inprogress",
        due: "Dec 16, 2026"
    },
    {
        id: 5,
        title: "Write API Documentation",
        description: "Document all end points and request/responses.",
        priority: "Medium Priority",
        category: "Development",
        status: "inprogress",
        due: "Dec 21, 2026"
    },
    {
        id: 6,
        title: "Initial Project Setup",
        description: "Configured git repository and project structure.",
        priority: "Low Priority",
        category: "Development",
        status: "done",
        due: "Dec 12, 2026"
    }
];
var savedTasks=localStorage.getItem('tasks')
var tasks = savedTasks ? JSON.parse(savedTasks) : defaultTasks;
if (!Array.isArray(tasks)) {
    tasks = defaultTasks;
}
var todoColumn = document.getElementById("todo");
var progressColumn = document.getElementById("inprogress");
var doneColumn = document.getElementById("done");
var filteredTasks = tasks;
function render()
{
    todoColumn.querySelectorAll(".task-card").forEach(card => card.remove());
    progressColumn.querySelectorAll(".task-card").forEach(card => card.remove());
    doneColumn.querySelectorAll(".task-card").forEach(card => card.remove());
    filteredTasks.forEach(function(task)
    {
    var card = `
            <div class="task-card"
            draggable="true"
            data-task-id="${task.id}"
            role="article">
            <h3 class="task-title">${task.title}</h3>
            <p>${task.description || ""}</p>
            <div class="badges">
              <span class="priority ${task.priority.split(" ")[0].toLowerCase()}">
                ${task.priority}
              </span>
              <span class="category ${task.category?.toLowerCase()}">${task.category || ""}</span>
            </div>
            <p class="due-date">Due Date: ${task.due}</p>
            <button class="move-left" data-id="${task.id}">Move Left</button>
            <button class="move-right" data-id="${task.id}">Move Right</button>
            <button class="delete-task" data-id="${task.id}">Delete</button>
        </div>
    `;
    if(task.status === "todo")
    {
        todoColumn.innerHTML += card;
    }
    else if(task.status === "inprogress")
    {
        progressColumn.innerHTML += card;
    }
    else if(task.status === "done")
    {
        doneColumn.innerHTML += card;
    }
    });
    document.getElementById("todoCount").textContent =tasks.filter(task => task.status === "todo").length;
    document.getElementById("progressCount").textContent =tasks.filter(task => task.status === "inprogress").length;
    document.getElementById("doneCount").textContent =tasks.filter(task => task.status === "done").length;
}
render();
var form = document.getElementById("taskForm");
var taskInput = document.getElementById("taskInput");
var priorityInput = document.getElementById("priorityInput");
var descriptionInput = document.getElementById("descriptionInput");
var categoryInput = document.getElementById("categoryInput");
var dueDateInput = document.getElementById("dueDateInput");
form.addEventListener("submit", function(event)
{
    event.preventDefault();
    var title = taskInput.value.trim();
    var description = descriptionInput.value.trim();
    var priority = priorityInput.value;
    if(title === "")
    {
      return;
    }
    tasks.push({
    id: Date.now(),
    title: title,
    description: description,
    priority: priority,
    category: categoryInput.value,
    due: dueDateInput.value,
    status: "todo"
    });
    saveTasks();
    render();
    taskInput.value = "";
    descriptionInput.value = "";
    priorityInput.selectedIndex = 0;
    categoryInput.selectedIndex = 0;
    dueDateInput.value = "";taskInput.value = "";
});
var board = document.querySelector(".board");
board.addEventListener("click", function(event)
{
 var button = event.target;
 if(button.classList.contains("move-right"))
 {
  var taskId = Number(button.dataset.id);
  var task = tasks.find(t => t.id === taskId);
  if(task.status === "todo")
  {
    task.status = "inprogress";
  }
  else if(task.status === "inprogress")
  {
    task.status = "done";
  }
  saveTasks();
  render();
 }
 if(button.classList.contains("move-left"))
 {
    var taskId = Number(button.dataset.id);
    var task = tasks.find(t => t.id === taskId);
    if(task.status === "done")
    {
        task.status = "inprogress";
    }
    else if(task.status === "inprogress")
    {
        task.status = "todo";
    }
    saveTasks();
    render();
 }
 if(button.classList.contains("delete-task"))
 {
    var taskId = Number(button.dataset.id);

    if(confirm("Are you sure you want to delete this task?"))
    {
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasks();
        render();
    }
 }
});
function saveTasks(){
    localStorage.setItem('tasks',JSON.stringify(tasks))
}
var importBtn = document.getElementById("importBtn");
var importStatus = document.getElementById("importStatus");
async function importTasks() {
    try {
        importStatus.textContent = "Importing...";
        var response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
        if (!response.ok) {
             throw new Error("Failed to fetch tasks");
        }
        var data = await response.json();
        importStatus.textContent = "Import successful!";
        var newTasks = data.map(function(item) {
         return {
         id: Date.now() + item.id,
         title: item.title,
         description: "",
         priority: "Low Priority",
         category: "Development",
         due: "Dec 31, 2026",
         status: item.completed ? "done" : "todo"
         };
        });
        tasks.push(...newTasks);
        saveTasks();
        render();
    }
    catch(error) {
        importStatus.textContent = "Something went wrong. Please try again!";
    }
}
importBtn.addEventListener("click", importTasks);
var searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function() {
    var searchText = searchInput.value.toLowerCase();
     filteredTasks = tasks.filter(function(task) {
    return task.title.toLowerCase().includes(searchText);
    });
    render();
});
// DRAG AND DROP

board.addEventListener("dragstart", function(event) {

    var card = event.target.closest(".task-card");

    if (!card) return;

    event.dataTransfer.setData(
        "text/plain",
        card.dataset.taskId
    );

    event.dataTransfer.effectAllowed = "move";
});

board.addEventListener("dragover", function(event) {

    var column = event.target.closest(".column");

    if (!column) return;

    event.preventDefault();

    column.classList.add("drag-over");
});

board.addEventListener("dragleave", function(event) {

    var column = event.target.closest(".column");

    if (!column) return;

    if (!column.contains(event.relatedTarget)) {
        column.classList.remove("drag-over");
    }
});

board.addEventListener("drop", function(event) {

    var column = event.target.closest(".column");

    if (!column) return;

    event.preventDefault();

    var taskId = Number(
        event.dataTransfer.getData("text/plain")
    );

    var task = tasks.find(t => t.id === taskId);

    if (task) {

        task.status = column.id;

        saveTasks();

        render();
    }

    document.querySelectorAll(".column").forEach(function(col) {
        col.classList.remove("drag-over");
    });
});
board.addEventListener("dragend", function() {
    document.querySelectorAll(".column").forEach(function(col) {
        col.classList.remove("drag-over");
    });

});