document.addEventListener('DOMContentLoaded', () => {
    const taskinput = document.getElementById('task');

    const addTaskbtn = document.getElementById('task-input-btn');

    const tasklist = document.getElementById('task-list');

    const emptyimage = document.getElementById('empty-image')

    const todocontainer = document.querySelector('.todocontainer');

    const progress = document.getElementById('progress');

    const progressbarnumber = document.getElementById('number');

    const toogleemptystate = () => {

        emptyimage.style.display = tasklist.children.length === 0 ? 'block' : 'none';
        todocontainer.style.width =tasklist.children.length > 0 ? '100%' : '50%';
    }

    const updateProgressBar = () => {
        const totalTasks = tasklist.children.length;
        const completedTasks = tasklist.querySelectorAll('.Checkbox:checked').length;
        progress.style.width = totalTasks ? `${((completedTasks / totalTasks) * 100)}%` : '0%';
        progressbarnumber.textContent = `${completedTasks} / ${totalTasks}`;

        if(totalTasks > 0 && completedTasks === totalTasks) {
            if (typeof window.confetti === 'function') {
                window.confetti({
                    particleCount: 300,
                    spread: 90,
                    origin: { y: 1 }
                });
            }
        }
    }

    // Helper to get tasks from localStorage
    function getTasksFromStorage() {
        return JSON.parse(localStorage.getItem('tasks') || '[]');
    }
    // Helper to save tasks to localStorage
    function saveTasksToStorage(tasks) {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    // Save all current tasks to localStorage
    function saveAllTasks() {
        const tasks = Array.from(tasklist.children).map(li => ({
            text: li.querySelector('span').innerText,
            completed: li.querySelector('.Checkbox').checked
        }));
        saveTasksToStorage(tasks);
    }
    // Create and insert a task element
    function createTaskElement(tasktext, completed = false) {
        const li = document.createElement('li');
        li.innerHTML = `
        <input type="Checkbox" class="Checkbox">
        <span> ${tasktext} </span>
        <div class="task-btn">
            <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
            <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
        `;
        const edit_btn = li.querySelector('.edit-btn');
        const Checkbox = li.querySelector('.Checkbox');
        const taskText = li.querySelector('span');
        Checkbox.checked = completed;
        if (completed) {
            li.classList.add('completed');
            taskText.style.textDecoration = 'line-through';
            taskText.style.color = 'Black';
            li.style.background = '#e6748eff';
            edit_btn.disabled = true;
            edit_btn.style.opacity = '0.5';
            edit_btn.style.pointerEvents = 'none';
        }
        Checkbox.addEventListener('change', () => {
            const isChecked = Checkbox.checked;
            li.classList.toggle('completed', isChecked);
            taskText.style.textDecoration = isChecked ? 'line-through' : 'none';
            taskText.style.color = isChecked ? 'Black' : '#fff';
            li.style.background = isChecked ? '#e6748eff' : 'rgba(255, 194, 209, 0.3)';
            edit_btn.disabled = isChecked;
            edit_btn.style.opacity = isChecked ? '0.5' : '1';
            edit_btn.style.pointerEvents = isChecked ? 'none' : 'auto';
            saveAllTasks();
            updateProgressBar();
        });
        edit_btn.addEventListener('click', () => {
            if(!Checkbox.checked) {
                taskinput.value = taskText.innerText;
                li.remove();
                saveAllTasks();
                toogleemptystate();
                updateProgressBar();
            }
        });
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            saveAllTasks();
            toogleemptystate();
            updateProgressBar();
        });
        tasklist.prepend(li);
    }
    // Render all tasks from storage
    function renderTasksFromStorage() {
        const tasks = getTasksFromStorage();
        tasklist.innerHTML = '';
        tasks.forEach(task => {
            createTaskElement(task.text, task.completed);
        });
        toogleemptystate();
        updateProgressBar();
    }

    const savetask = () => {
        const task = Array.from(tasklist.querySelectorAll('li')).map(li => ({
            text: li.querySelector('span').textContent,
            compl
        }))
    };

    const addTask = (event) => {
        event.preventDefault();
        const tasktext = taskinput.value.trim();
        if(tasktext === '') {
            return;
        }
        createTaskElement(tasktext, false);
        taskinput.value = '';
        saveAllTasks();
        toogleemptystate();
        updateProgressBar();
    } 

    addTaskbtn.addEventListener('click', addTask);
    taskinput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            addTask(e);
        }
    });
    // On page load, render tasks from storage
    renderTasksFromStorage();
});