import React, { useState, useEffect } from 'react'

function EditModal({ todo, onSave, onClose }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [dueTime, setDueTime] = useState('')

  useEffect(() => {
    if (todo) {
      setTitle(todo.title)
      setDescription(todo.description || '')
      setDueDate(todo.dueDate)
      setDueTime(todo.dueTime)
    }
  }, [todo])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !dueDate || !dueTime) {
      alert('Please fill in all required fields')
      return
    }

    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        dueDate,
        dueTime
      })
    } catch (error) {
      //Note here that error is handled in parent component
    }
  }

  return (
    <div className="modal-overlay active">
      <div className="modal">
        <div className="modal-header">
          Edit Task
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form id="editForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="editTitle">Task Title</label>
            <input
              type="text"
              id="editTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="editDescription">Description</label>
            <textarea
              id="editDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="editDate">Due Date</label>
            <input
              type="date"
              id="editDate"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="editTime">Due Time</label>
            <input
              type="time"
              id="editTime"
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
              required
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditModal
