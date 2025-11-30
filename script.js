// ---------------------------------------------------------
// Run all code only after the HTML document has fully loaded
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {

    // 1. Select DOM elements (button, input field, and task list)
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // ---------------------------------------------------------
    // Function: addTask
    // Purpose: Add a new task to the list when user clicks button or presses Enter
    // ---------------------------------------------------------
    function addTask() {

        // Get and trim the task text entered by the user
        const taskText = taskInput.value.trim();

        // Check if the input is empty
        if (taskText === "") {
            alert("Please enter a task.");
            return; // stop function
        }

        // Create a new <li> element to hold the task
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        // Create a "Remove" button for deleting tasks
        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";
        removeBtn.className = 'remove-btn';

        // When the remove button is clicked, remove the entire <li>
        removeBtn.onclick = function () {
            taskList.removeChild(listItem);
        };

        // Add the remove button INSIDE the <li>
        listItem.appendChild(removeBtn);

        // Finally, append the new task <li> to the <ul>
        taskList.appendChild(listItem);

        // Clear the input field after adding the task
        taskInput.value = "";
    }

    // ---------------------------------------------------------
    // Event Listener: Add task when "Add Task" button is clicked
    // ---------------------------------------------------------
    addButton.addEventListener('click', addTask);

    // ---------------------------------------------------------
    // Event Listener: Add task when user presses "Enter" key
    // ---------------------------------------------------------
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

});
