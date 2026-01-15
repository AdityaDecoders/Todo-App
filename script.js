// ===== DATA =====
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// ===== DOM ELEMENTS =====
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const completedList = document.getElementById('completed-list');
const darkModeToggle = document.getElementById('dark-mode-toggle');

const pendingSection = document.getElementById('pending-section');
const completedSection = document.getElementById('completed-section');

// ===== RENDER FUNCTION =====
function renderTodos() {
    todoList.innerHTML = '';
    completedList.innerHTML = '';

    let hasPending = false;
    let hasCompleted = false;

    todos.forEach((todo, index) => {
        const li = document.createElement('li');

        const tick = document.createElement('span');
        tick.innerHTML = todo.completed ? '✔️ ' : '';

        const span = document.createElement('span');
        span.innerText = todo.text;

        if (todo.completed) {
            span.style.textDecoration = 'line-through';
            hasCompleted = true;
        } else {
            hasPending = true;
        }

        span.addEventListener('click', () => {
            todo.completed = !todo.completed;
            saveAndRender();
        });

        // buttons
        const btnDiv = document.createElement('div');
        btnDiv.className = 'todo-buttons';

        const editBtn = document.createElement('button');
        editBtn.innerText = 'Edit';
        editBtn.className = 'edit-btn';
        editBtn.onclick = () => {
            const newText = prompt('Edit your todo:', todo.text);
            if (newText && newText.trim()) {
                todo.text = newText.trim();
                saveAndRender();
            }
        };

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = () => {
            todos.splice(index, 1);
            saveAndRender();
        };

        btnDiv.append(editBtn, deleteBtn);
        li.append(tick, span, btnDiv);

        if (todo.completed) {
            completedList.appendChild(li);
        } else {
            todoList.appendChild(li);
        }
    });

    // ✅ SHOW / HIDE SECTIONS
    pendingSection.style.display = hasPending ? 'block' : 'none';
    completedSection.style.display = hasCompleted ? 'block' : 'none';
}

// ===== SAVE & RENDER =====
function saveAndRender() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

// ===== ADD TASK =====
addBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();

    if (text === '') {
        alert('Please enter a task.');
        return;
    }

    todos.push({ text, completed: false });
    todoInput.value = '';
    saveAndRender();
});

// ===== ENTER KEY SUPPORT =====
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// ===== DARK MODE =====
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// ===== INITIAL RENDER =====
renderTodos();
