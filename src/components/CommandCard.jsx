import './CommandCard.css'

function CommandCard({ command, onEdit, onDelete }) {
  return (
    <div className="command-card">
      <div className="card-body">
        <h3 className="card-name">{command.name}</h3>
        <code className="card-command">{command.command}</code>
        <p className="card-description">{command.description}</p>
      </div>
      <div className="card-actions">
        <button className="btn btn-edit" onClick={() => onEdit(command.id)}>Edit</button>
        <button className="btn btn-delete" onClick={() => onDelete(command.id)}>Delete</button>
      </div>
    </div>
  )
}

export default CommandCard