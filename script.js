let tasks = [];
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const filterSelect = document.getElementById('filter-select');

taskForm.addEventListener('kumpulkan', addTask);
taskList.addEventListener('klik', deleteTask);
filterSelect.addEventListener('ubah', filterTasks);

function addTask(e) {
    e.preventDefault();
    const task = taskInput.value.trim();
    if (task === '') {
        alert('Tambahkan tugas...');
        return;
    }
    tasks.push({ text: task, completed: false });
    taskInput.value = '';
    renderTasks();
}

function deleteTask(e) {
    if (e.target.classList.contains('delete-btn')) {
        const taskIndex = Array.prototype.indexOf.call(taskList.children, e.target.parentNode);
        tasks.splice(taskIndex, 1);
        renderTasks();
    }
}

function filterTasks() {
    const filterValue = filterSelect.value;
    const filteredTasks = tasks.filter(task => {
        if (filterValue === 'semua') return true;
        if (filterValue === 'terpenuhi') return task.completed;
        if (filterValue === 'belum terprnuhi') return !task.completed;
    });
    renderTasks(filteredTasks);
}

function renderTasks(tasksToRender = tasks) {
    taskList.innerHTML = '';
    tasksToRender.forEach((task, index) => {
        const taskElement = document.createElement('li');
        taskElement.classList.add('task');
        if (task.completed) taskElement.classList.add('terpenuhi');
        taskElement.innerHTML = `
            ${task.text}
            <button class="delete-btn">Delete</button>
        `;
        taskList.appendChild(taskElement);
    });
}