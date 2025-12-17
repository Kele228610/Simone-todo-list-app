import React from 'react'

function TodoItem({ todo, isOverdue, onToggleComplete, onEdit, onDelete }) {
  const escapeHtml = (text) => {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }

  return (
    <div className={`task-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={todo.completed}
        onChange={(e) => onToggleComplete(todo.id, e.target.checked)}
      />
      <div className="task-content">
        <h3 className="task-title" dangerouslySetInnerHTML={{ __html: escapeHtml(todo.title) }} />
        {todo.description && (
          <p className="task-description" dangerouslySetInnerHTML={{ __html: escapeHtml(todo.description) }} />
        )}
        <div className="task-datetime">{todo.dueDate} at {todo.dueTime}</div>
        {isOverdue && <div className="badge-overdue">Overdue</div>}
      </div>
      <div className="task-actions">
        <button className="btn-icon" onClick={() => onEdit(todo)}>✎ Edit</button>
        <button className="btn-icon delete" onClick={() => onDelete(todo)}>🗑 Delete</button>
      </div>
    </div>
  )
}

export default TodoItem
