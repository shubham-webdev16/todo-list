// DOM Elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const errorMsg = document.getElementById('error-msg');

// Array to hold tasks (in-memory, no persistence as per guide)
let tasks = [];

// Function to generate a random pastel color for uniqueness
function getRandomColor() {
    const colors = ['#ffb3ba', '#ffdfba', '#ffffba', '#baffc9', '#bae1ff', '#e8baff'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Step 3: Add event listener on the Add button
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    
    // Basic validation (unique touch: prevent empty tasks)
    if (!taskText) {
        errorMsg.textContent = 'Please enter a task!';
        errorMsg.style.opacity = '1';
        setTimeout(() => errorMsg.style.opacity = '0', 2000);
        return;
    }
    
    errorMsg.style.opacity = '0';
    
    // Step 4: Append new tasks as list items dynamically
    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    taskItem.style.backgroundColor = getRandomColor(); // Unique color-coding
    
    taskItem.innerHTML = `
        <span class="task-text">${taskText}</span>
        <div class="task-actions">
            <button class="complete-btn" title="Mark Complete">✔</button>
            <button class="remove-btn" title="Remove Task">✖</button>
        </div>
    `;
    
    taskList.appendChild(taskItem);
    tasks.push(taskItem); // Store in array for potential future use
    
    // Clear input
    taskInput.value = '';
    
    // Step 5: Implement functionality to mark tasks complete (toggle class)
    const completeBtn = taskItem.querySelector('.complete-btn');
    const taskTextSpan = taskItem.querySelector('.task-text');
    
    completeBtn.addEventListener('click', () => {
        taskItem.classList.toggle('completed');
    });
    
    // Step 6: Add remove button for each task to delete it
    const removeBtn = taskItem.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        taskList.removeChild(taskItem);
        tasks = tasks.filter(task => task !== taskItem); // Remove from array
    });
});

// Step 7 & 8: Testing and instant UI updates are handled by the event listeners above.
// - Adding: Triggers on button click, appends instantly.
// - Completing: Toggles class instantly.
// - Deleting: Removes element instantly.
// No page reload needed; all updates are dynamic.