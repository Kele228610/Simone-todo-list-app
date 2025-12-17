import React, { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import FilterButtons from './components/FilterButtons'
import EditModal from './components/EditModal'
import DeleteModal from './components/DeleteModal'
import Toast from './components/Toast'

function App() {
  const [todos, setTodos] = useState([])
  const [currentFilter, setCurrentFilter] = useState('all')
  const [editingTodo, setEditingTodo] = useState(null)
  const [deletingTodo, setDeletingTodo] = useState(null)
  const [toasts, setToasts] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  // TThis is for loading dark mode preference:

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.body.classList.add('dark-mode')
    }
  }, [])

  // Fetch todos on mount(1st render)
  useEffect(() => {
    fetchTodos()
  }, [])

  // THis is for applying dark mode to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  // fetching todos from backend
  const fetchTodos = async () => {
    try {
      const response = await fetch('/api/todos')
      if (!response.ok) throw new Error('Failed to fetch todos')
      const data = await response.json()
      setTodos(data)
    } catch (error) {
      console.error('Error fetching todos:', error)
      showToast('Error loading todos', 'error')
    }
  }

  // This is for CRUD operations:
  // Creating:
  const createTodo = async (title, description, dueDate, dueTime) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, dueDate, dueTime })
      })
      if (!response.ok) throw new Error('Failed to create todo')
      const newTodo = await response.json()
      setTodos(prev => [...prev, newTodo])
      showToast(`✓ Task "${title}" added!`, 'success')
      return newTodo
    } catch (error) {
      console.error('Error creating todo:', error)
      showToast('Error creating task', 'error')
      throw error
    }
  }

  // Updating:
  const updateTodo = async (id, updates) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })
      if (!response.ok) throw new Error('Failed to update todo')
      const updatedTodo = await response.json()
      setTodos(prev => prev.map(todo => todo.id === id ? updatedTodo : todo))
      showToast('✓ Task updated!', 'success')
      return updatedTodo
    } catch (error) {
      console.error('Error updating todo:', error)
      showToast('Error updating task', 'error')
      throw error
    }
  }

  // Deleting:
  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete todo')
      setTodos(prev => prev.filter(todo => todo.id !== id))
      showToast('✓ Task deleted', 'success')
    } catch (error) {
      console.error('Error deleting todo:', error)
      showToast('Error deleting task', 'error')
      throw error
    }
  }

  // This is for showing toast notifications:
  const showToast = (message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 3000)
  }

  // This is for toggling dark mode:
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode)
  }
// Handlers for edit modals:
  const handleEdit = (todo) => {
    setEditingTodo(todo)
  }
// Handlers for delete modals:
  const handleDelete = (todo) => {
    setDeletingTodo(todo)
  }
  // Handlers to close edit modals:

  const closeEditModal = () => {
    setEditingTodo(null)
  }
// Handlers to close delete modals:
  const closeDeleteModal = () => {
    setDeletingTodo(null)
  }

  // Main rendering:
  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h1>TODO LIST</h1>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        <TodoForm onSubmit={createTodo} />
        <FilterButtons currentFilter={currentFilter} onFilterChange={setCurrentFilter} todos={todos} />
        <TodoList
          todos={todos}
          currentFilter={currentFilter}
          onToggleComplete={(id, completed) => updateTodo(id, { completed })}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {editingTodo && (
        <EditModal
          todo={editingTodo}
          onSave={(updates) => updateTodo(editingTodo.id, updates).then(closeEditModal)}
          onClose={closeEditModal}
        />
      )}

      {deletingTodo && (
        <DeleteModal
          todo={deletingTodo}
          onConfirm={() => deleteTodo(deletingTodo.id).then(closeDeleteModal)}
          onClose={closeDeleteModal}
        />
      )}

      {toasts.map(toast => (
        <Toast key={toast.id} message={toast.message} type={toast.type} />
      ))}
    </div>
  )
}

export default App
