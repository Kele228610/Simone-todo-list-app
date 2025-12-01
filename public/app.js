// FRONTEND - Vanilla JavaScript (Using fetch with .then())

console.log('App.js loaded!');

const appState = {
    todos: [],
    currentFilter: 'all',
    editingId: null,
    deletingId: null,
};

const elements = {
    form: document.getElementById('taskForm'),
    titleInput: document.getElementById('taskTitle'),
    descInput: document.getElementById('taskDescription'),
    dateInput: document.getElementById('taskDate'),
    timeInput: document.getElementById('taskTime'),
    tasksList: document.getElementById('tasksList'),
    filterButtons: document.getElementById('filterButtons'),
    editModal: document.getElementById('editModal'),
    editForm: document.getElementById('editForm'),
    editTitle: document.getElementById('editTitle'),
    editDesc: document.getElementById('editDescription'),
    editDate: document.getElementById('editDate'),
    editTime: document.getElementById('editTime'),
    closeEditBtn: document.getElementById('closeEditModal'),
    cancelEditBtn: document.getElementById('cancelEdit'),
    deleteModal: document.getElementById('deleteModal'),
    closeDeleteBtn: document.getElementById('closeDeleteModal'),
    cancelDeleteBtn: document.getElementById('cancelDelete'),
    confirmDeleteBtn: document.getElementById('confirmDelete'),
    themeBtn: document.getElementById('themeToggle'),
};

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('remove');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function isOverdue(todo) {
    if (todo.completed) return false;
    const now = new Date();
    const taskDateTime = new Date(`${todo.dueDate}T${todo.dueTime}`);
    return taskDateTime < now;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getFilteredTodos() {
    switch (appState.currentFilter) {
        case 'completed':
            return appState.todos.filter(t => t.completed);
        case 'overdue':
            return appState.todos.filter(t => isOverdue(t));
        case 'all':
        default:
            return appState.todos;
    }
}

function getCounts() {
    return {
        all: appState.todos.length,
        completed: appState.todos.filter(t => t.completed).length,
        overdue: appState.todos.filter(t => isOverdue(t)).length,
    };
}


// MAKING API CALLS
// ====================================================================

function apiCall(method, endpoint, data) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        }
    };
    
    if (data) {
        options.body = JSON.stringify(data);
    }
    
    return fetch(endpoint, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            return response.status === 204 ? null : response.json();
        })
        .catch(error => {
            console.error('API Error:', error);
            showToast('Error connecting to server', 'error');
            throw error;
        });
}

function fetchAllTodos() {
    console.log('Fetching all todos...');
    return apiCall('GET', '/api/todos')
        .then(todos => {
            console.log('Todos fetched:', todos);
            appState.todos = todos;
            renderTodos();
            return todos;
        });
}

function createTodo(title, description, dueDate, dueTime) {
    console.log('Creating todo:', { title, description, dueDate, dueTime });
    const newTodo = {
        title: title,
        description: description,
        dueDate: dueDate,
        dueTime: dueTime
    };
    
    return apiCall('POST', '/api/todos', newTodo)
        .then(createdTodo => {
            console.log('Todo created:', createdTodo);
            appState.todos.push(createdTodo);
            showToast(`✓ Task "${title}" added!`, 'success');
            renderTodos();
            return createdTodo;
        });
}

function updateTodo(id, updates) {
    console.log('Updating todo:', id, updates);
    return apiCall('PUT', `/api/todos/${id}`, updates)
        .then(updatedTodo => {
            console.log('Todo updated:', updatedTodo);
            const index = appState.todos.findIndex(t => t.id === id);
            if (index !== -1) {
                appState.todos[index] = updatedTodo;
            }
            showToast('✓ Task updated!', 'success');
            renderTodos();
            return updatedTodo;
        });
}

function deleteTodo(id) {
    console.log('Deleting todo:', id);
    return apiCall('DELETE', `/api/todos/${id}`)
        .then(() => {
            console.log('Todo deleted');
            appState.todos = appState.todos.filter(t => t.id !== id);
            showToast('✓ Task deleted', 'success');
            renderTodos();
        });
}


// RENDERING
// ====================================================================

function renderTodos() {
    const filtered = getFilteredTodos();
    const counts = getCounts();
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const filter = btn.dataset.filter;
        btn.textContent = `${filter.charAt(0).toUpperCase() + filter.slice(1)} (${counts[filter]})`;
    });
    
    if (filtered.length === 0) {
        elements.tasksList.innerHTML = `
            <div class="empty-state">
                <p>No tasks in this view. ${appState.currentFilter === 'all' ? 'Add your first task! 🎯' : 'Try a different filter.'}</p>
            </div>
        `;
        return;
    }
    
    elements.tasksList.innerHTML = filtered.map(todo => `
        <div class="task-item ${todo.completed ? 'completed' : ''}">
            <input type="checkbox" class="task-checkbox" ${todo.completed ? 'checked' : ''} onchange="handleToggleComplete(${todo.id})">
            <div class="task-content">
                <h3 class="task-title">${escapeHtml(todo.title)}</h3>
                ${todo.description ? `<p class="task-description">${escapeHtml(todo.description)}</p>` : ''}
                <div class="task-datetime">${todo.dueDate} at ${todo.dueTime}</div>
                ${isOverdue(todo) ? '<div class="badge-overdue">Overdue</div>' : ''}
            </div>
            <div class="task-actions">
                <button class="btn-icon" onclick="handleEdit(${todo.id})">✎ Edit</button>
                <button class="btn-icon delete" onclick="handleDelete(${todo.id})">🗑 Delete</button>
            </div>
        </div>
    `).join('');
}


// EVENT HANDLERS
// ====================================================================

elements.form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = elements.titleInput.value.trim();
    const description = elements.descInput.value.trim();
    const dueDate = elements.dateInput.value;
    const dueTime = elements.timeInput.value;
    
    if (!title || !dueDate || !dueTime) {
        showToast('Please fill in all required fields', 'warning');
        return;
    }
    
    createTodo(title, description, dueDate, dueTime)
        .then(() => {
            elements.form.reset();
        });
});

function handleToggleComplete(id) {
    const todo = appState.todos.find(t => t.id === id);
    if (!todo) return;
    updateTodo(id, { completed: !todo.completed });
}

function handleEdit(id) {
    const todo = appState.todos.find(t => t.id === id);
    if (!todo) return;
    appState.editingId = id;
    elements.editTitle.value = todo.title;
    elements.editDesc.value = todo.description;
    elements.editDate.value = todo.dueDate;
    elements.editTime.value = todo.dueTime;
    elements.editModal.classList.add('active');
}

function closeEditModal() {
    elements.editModal.classList.remove('active');
    appState.editingId = null;
}

elements.editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = elements.editTitle.value.trim();
    const description = elements.editDesc.value.trim();
    const dueDate = elements.editDate.value;
    const dueTime = elements.editTime.value;
    
    if (!title || !dueDate || !dueTime) {
        showToast('Please fill in all required fields', 'warning');
        return;
    }
    
    updateTodo(appState.editingId, {
        title: title,
        description: description,
        dueDate: dueDate,
        dueTime: dueTime
    })
    .then(() => {
        closeEditModal();
    });
});

elements.closeEditBtn.addEventListener('click', closeEditModal);
elements.cancelEditBtn.addEventListener('click', closeEditModal);

function handleDelete(id) {
    appState.deletingId = id;
    elements.deleteModal.classList.add('active');
}

function closeDeleteModal() {
    elements.deleteModal.classList.remove('active');
    appState.deletingId = null;
}

elements.confirmDeleteBtn.addEventListener('click', () => {
    deleteTodo(appState.deletingId)
        .then(() => {
            closeDeleteModal();
        });
});

elements.closeDeleteBtn.addEventListener('click', closeDeleteModal);
elements.cancelDeleteBtn.addEventListener('click', closeDeleteModal);

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        appState.currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

elements.themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    elements.themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});


// INITIALIZE
// ====================================================================

function initApp() {
    console.log('Initializing app...');
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        elements.themeBtn.textContent = '☀️';
    }
    fetchAllTodos();
}

document.addEventListener('DOMContentLoaded', initApp);