import './EmptyState.css'

function EmptyState() {
  return (
    <div className="empty-state">
      <span className="empty-icon">📦</span>
      <p className="empty-text">No commands saved yet. Add your first ricing command!</p>
    </div>
  )
}

export default EmptyState