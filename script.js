document.addEventListener('DOMContentLoaded', function () {

    // Select important DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Function to add a new task
    function addTask() {

        // Get the task text and remove extra spaces
        const taskText = taskInput.value.trim();

        // Check if task input is empty
        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // Create a new list item <li>
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        // Create the "Remove" button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";

        // Give the button a class name
        removeBtn.className = 'remove-btn';

        // When button is clicked → remove the <li>
        removeBtn.onclick = function () {
            taskList.removeChild(listItem);
        };

        // Add the button to the <li>
        listItem.appendChild(removeBtn);

        // Add the <li> to the list
        taskList.appendChild(listItem);

        // Clear the task input field
        taskInput.value = "";
    }

    // Add task when "Add Task" button is clicked
    addButton.addEventListener('click', addTask);

    // Add task when Enter key is pressed inside input
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

});
