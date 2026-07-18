// Selecting elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


// Add button event

addBtn.addEventListener("click", function(){

    // Get input value

    const task = taskInput.value;

    // Check empty input

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    // Create list item

    const li = document.createElement("li");

    // Create span

    const span = document.createElement("span");
    span.textContent = task;

    // Complete button

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    // Delete button

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Complete functionality

    completeBtn.addEventListener("click", function(){

        span.classList.toggle("completed");

    });

    // Delete functionality

    deleteBtn.addEventListener("click", function(){

        li.remove();

    });

    // Add elements inside li

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Add li to ul

    taskList.appendChild(li);

    // Clear input

    taskInput.value = "";

});