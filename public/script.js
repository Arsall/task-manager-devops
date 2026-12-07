const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Get tasks from backend
async function loadTasks() {
    const response = await fetch('/api/tasks');
    const tasks = await response.json();

    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.title;
        taskList.appendChild(li);
    });
}

// Send new task to backend
taskForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) return;

    const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: title })
    });

    const newTask = await response.json();

    const li = document.createElement('li');
    li.textContent = newTask.title;

    taskList.appendChild(li);

    taskInput.value = '';
});

// Load existing tasks when page opens
loadTasks();
