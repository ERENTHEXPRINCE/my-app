import CommandCard from './CommandCard'
import EmptyState from './EmptyState'
import './CommandList.css'

function CommandList({ commands, onEdit, onDelete }) {
  return (
    <div className="command-list">
      <h2 className="list-title">Saved Commands</h2>
      {commands.length === 0 ? (
        <EmptyState />
      ) : (
        commands.map((cmd) => (
          <CommandCard key={cmd.id} command={cmd} onEdit={onEdit} onDelete={onDelete} />
        ))
      )}
    </div>
  )
}

export default CommandList