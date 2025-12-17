import React from 'react'

function DeleteModal({ todo, onConfirm, onClose }) {
  return (
    <div className="modal-overlay active">
      <div className="modal">
        <div className="modal-header">
          Delete Task?
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <p>Are you sure you want to delete this task? This action cannot be undone.</p>
        <div className="modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          <button type="button" className="btn-delete-confirm" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal
