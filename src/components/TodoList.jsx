import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, currentFilter, onToggleComplete, onEdit, onDelete }) {
  const isOverdue = (todo) => {
    if (todo.completed) return false
    const now = new Date()
    const taskDateTime = new Date(`${todo.dueDate}T${todo.dueTime}`)
    return taskDateTime < now
  }

  const getFilteredTodos = () => {
    switch (currentFilter) {
      case 'completed':
        return todos.filter(t => t.completed)
      case 'overdue':
        return todos.filter(t => isOverdue(t))
      case 'all':
      default:
        return todos
    }
  }

  const filteredTodos = getFilteredTodos()

  if (filteredTodos.length === 0) {
    return (
      <div className="tasks-list">
        <div className="empty-state">
          <p>
            No tasks in this view.{' '}
            {currentFilter === 'all'
              ? 'Add your first task! 🎯'
              : 'Try a different filter.'
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="tasks-list">
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isOverdue={isOverdue(todo)}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default TodoList
