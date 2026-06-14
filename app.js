// Selecting DOM components
const taskInput = document.getElementById('taskInput');
const mainActionButton = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Global reference pointer to know which specific item is being edited
let currentEditElement = null;

// Primary click controller function
function handleTaskAction() {
    const inputValue = taskInput.value.trim();

    if (inputValue === "") {
        alert("Please write something before submitting!");
        return;
    }

    // BRANCH 1: Creating/Adding a New Task
    // FIX: Using textContent instead of innerHTML for safer string matching
    if (mainActionButton.textContent.trim() === "Add") { 
        
        // 1. Create task item row container
        const li = document.createElement('li');
        li.classList.add('todo-item');

        // 2. Create the inner span container to safely track text
        const spanText = document.createElement('span');
        spanText.classList.add('todo-text');
        spanText.textContent = inputValue; // Safe text insertion

        // 3. Create structural wrapper for option elements
        const btnContainer = document.createElement('div');
        btnContainer.classList.add('action-btns');

        // 4. Create standard Edit Button elements
        const editBtn = document.createElement('button');
        editBtn.classList.add('edit-btn');
        editBtn.textContent = "Edit";
        
        // Bind Edit event workflow inline safely
        editBtn.addEventListener('click', function() {
            // Push old string text back to the form input field
            taskInput.value = spanText.textContent; 
            // Swap main system execution button state view to Save mode
            mainActionButton.textContent = "Save"; 
            // Record target pointer reference globally to edit later
            currentEditElement = spanText; 
            taskInput.focus();
        });

        // 5. Create standard Delete Button elements
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener('click', function() {
            taskList.removeChild(li);
        });

        // 6. Connect dynamic structure layout fragments
        btnContainer.appendChild(editBtn);
        btnContainer.appendChild(deleteBtn);
        li.appendChild(spanText);
        li.appendChild(btnContainer);
        taskList.appendChild(li);

    } 
    // BRANCH 2: Saving / Overwriting an existing Task item entry
    else if (mainActionButton.textContent.trim() === "Save") {
        
        // Update the target element text directly using the current input data
        currentEditElement.textContent = inputValue;
        
        // Reset system interface back to original "Add" default state
        mainActionButton.textContent = "Add";
        currentEditElement = null;
    }

    // Post-execution input maintenance routine
    taskInput.value = "";
    taskInput.focus();
}

// Attach isolated single listener connection loop
mainActionButton.addEventListener('click', handleTaskAction);

// Facilitate quick accessibility processing by binding keyboard Enter key mappings
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleTaskAction();
    }
});