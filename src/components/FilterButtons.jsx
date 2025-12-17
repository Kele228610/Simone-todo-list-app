import React from 'react'

function FilterButtons({ currentFilter, onFilterChange, todos }) {
  const getCounts = () => {
    return {
      all: todos.length,
      completed: todos.filter(t => t.completed).length,
      overdue: todos.filter(t => {
        if (t.completed) return false
        const now = new Date()
        const taskDateTime = new Date(`${t.dueDate}T${t.dueTime}`)
        return taskDateTime < now
      }).length,
    }
  }

  const counts = getCounts()
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'completed', label: 'Completed' },
    { key: 'overdue', label: 'Overdue' }
  ]

  return (
    <div className="filters" id="filterButtons">
      {filters.map(filter => (
        <button
          key={filter.key}
          className={`filter-btn ${currentFilter === filter.key ? 'active' : ''}`}
          data-filter={filter.key}
          onClick={() => onFilterChange(filter.key)}
        >
          {filter.label} ({counts[filter.key]})
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
