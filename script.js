var tasks = [
    {
        id: 1,
        title: "Design Homepage Layout",
        priority: "High Priority",
        status: "todo"
    },
    {
        id: 2,
        title: "Setup Database Schema",
        priority: "Medium Priority",
        status: "todo"
    },
    {
        id: 3,
        title: "Research Competitor Features",
        priority: "Low Priority",
        status: "todo"
    },
    {
        id: 4,
        title: "Develop User Authentication",
        priority: "High Priority",
        status: "inprogress"
    },
    {
        id: 5,
        title: "Write API Documentation",
        priority: "Medium Priority",
        status: "inprogress"
    },
    {
        id: 6,
        title: "Initial Project Setup",
        priority: "Low Priority",
        status: "done"
    }
];
var todoColumn = document.getElementById("todo");
var progressColumn = document.getElementById("inprogress");
var doneColumn = document.getElementById("done");
function render()
{
    todoColumn.querySelectorAll(".task-card").forEach(card => card.remove());
    progressColumn.querySelectorAll(".task-card").forEach(card => card.remove());
    doneColumn.querySelectorAll(".task-card").forEach(card => card.remove());
    tasks.forEach(function(task)
    {
    var card = `
        <div class="task-card">
            <h3 class="task-title">${task.title}</h3>
            <p>${task.priority}</p>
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
form.addEventListener("submit", function(event)
{
    event.preventDefault();
    var title = taskInput.value.trim();
    var priority = priorityInput.value;
    if(title === "")
    {
      return;
    }
    tasks.push({
    id: Date.now(),
    title: title,
    priority: priority,
    status: "todo"
    });
    render();
    taskInput.value = "";
    priorityInput.selectedIndex = 0;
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
    render();
 }
 if(button.classList.contains("delete-task"))
 {
    var taskId = Number(button.dataset.id);

    if(confirm("Are you sure you want to delete this task?"))
    {
        tasks = tasks.filter(task => task.id !== taskId);
        render();
    }
 }
});