// ====================================================================
// THIS IS BACKEND SERVER - Node.js + Express
// ====================================================================

import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React build
app.use(express.static('dist'));

// Serve static assets from public directory
app.use(express.static('public'));

// Data Storage
let todos = [];
let nextId = 1;

// ====================================================================
// ENDPOINT 1: GET /api/todos - Get all todos
// ====================================================================
app.get('/api/todos', (request, response) => {
    console.log('GET /api/todos - Fetching all todos');
    response.json(todos);
});

// ====================================================================
// ENDPOINT 2: POST /api/todos - Create new todo
// ====================================================================
app.post('/api/todos', (request, response) => {
    console.log('POST /api/todos - Creating new todo');
    console.log('Received data:', request.body);
    
    const { title, description, dueDate, dueTime } = request.body;
    
    if (!title || !dueDate || !dueTime) {
        return response.status(400).json({ 
            error: 'Missing required fields: title, dueDate, dueTime' 
        });
    }
    
    const newTodo = {
        id: nextId++,
        title: title,
        description: description || '',
        dueDate: dueDate,
        dueTime: dueTime,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    console.log('Created todo:', newTodo);
    
    response.status(201).json(newTodo);
});

// ====================================================================
// ENDPOINT 3: PUT /api/todos/:id - Update todo
// ====================================================================
app.put('/api/todos/:id', (request, response) => {
    const id = request.params.id;
    console.log('PUT /api/todos/' + id + ' - Updating todo');
    
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(id));
    
    if (todoIndex === -1) {
        return response.status(404).json({ error: 'Todo not found' });
    }
    
    const existingTodo = todos[todoIndex];
    
    if (request.body.title !== undefined) existingTodo.title = request.body.title;
    if (request.body.description !== undefined) existingTodo.description = request.body.description;
    if (request.body.dueDate !== undefined) existingTodo.dueDate = request.body.dueDate;
    if (request.body.dueTime !== undefined) existingTodo.dueTime = request.body.dueTime;
    if (request.body.completed !== undefined) existingTodo.completed = request.body.completed;
    
    console.log('Updated todo:', existingTodo);
    response.json(existingTodo);
});

// ====================================================================
// ENDPOINT 4: DELETE /api/todos/:id - Delete todo
// ====================================================================
app.delete('/api/todos/:id', (request, response) => {
    const id = request.params.id;
    console.log('DELETE /api/todos/' + id + ' - Deleting todo');
    
    const todoIndex = todos.findIndex(todo => todo.id === parseInt(id));
    
    if (todoIndex === -1) {
        return response.status(404).json({ error: 'Todo not found' });
    }
    
    const deletedTodo = todos.splice(todoIndex, 1)[0];
    console.log('Deleted todo:', deletedTodo);
    
    response.json({ message: 'Todo deleted successfully', todo: deletedTodo });
});

// ====================================================================
// START SERVER
// ====================================================================

app.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════╗');
    console.log('║   To-Do App Backend Server Started! ✓          ║');
    console.log('║   Server running at: http://localhost:5000     ║');
    console.log('╚════════════════════════════════════════════════╝');
    console.log('');
    console.log('API Endpoints:');
    console.log('  GET    /api/todos      - Get all todos');
    console.log('  POST   /api/todos      - Create new todo');
    console.log('  PUT    /api/todos/:id  - Update a todo');
    console.log('  DELETE /api/todos/:id  - Delete a todo');
    console.log('');
});
