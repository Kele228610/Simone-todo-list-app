import React, { useState } from 'react'

function TodoForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [dueTime, setDueTime] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !dueDate || !dueTime) {
      alert('Please fill in all required fields')
      return
    }

    try {
      await onSubmit(title.trim(), description.trim(), dueDate, dueTime)
      // This is for reset form
      setTitle('')
      setDescription('')
      setDueDate('')
      setDueTime('')
    } catch (error) {
      // Error is handled in parent component
    }
  }

  return (
    <div className="form-section">
      <form id="taskForm" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="taskTitle">Task Title</label>
          <input
            type="text"
            id="taskTitle"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="taskDescription">Description (Optional)</label>
          <textarea
            id="taskDescription"
            placeholder="Add task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="taskDate">Due Date</label>
          <input
            type="date"
            id="taskDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="taskTime">Due Time</label>
          <input
            type="time"
            id="taskTime"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-add">+ Add Task</button>
      </form>
    </div>
  )
}

export default TodoForm
