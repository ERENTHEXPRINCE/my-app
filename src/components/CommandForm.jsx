import { useState, useEffect } from 'react'
import './CommandForm.css'

function CommandForm({ onSave, editingCommand, onCancelEdit }) {
  const [name, setName] = useState('')
  const [command, setCommand] = useState('')
  const [description, setDescription] = useState('')

  const isEditing = !!editingCommand

  useEffect(() => {
    if (editingCommand) {
      setName(editingCommand.name)
      setCommand(editingCommand.command)
      setDescription(editingCommand.description)
    }
  }, [editingCommand])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedCommand = command.trim()
    if (!trimmedName || !trimmedCommand) return

    onSave({ name: trimmedName, command: trimmedCommand, description: description.trim() })
    setName('')
    setCommand('')
    setDescription('')
  }

  function handleCancel() {
    setName('')
    setCommand('')
    setDescription('')
    if (onCancelEdit) onCancelEdit()
  }

  return (
    <form className="command-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{isEditing ? 'Edit Command' : 'Add a Command'}</h2>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Set GTK theme"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="command">Command</label>
        <input
          id="command"
          type="text"
          placeholder="e.g. gsettings set ..."
          className="command-input"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
        />
      </div>
      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows="3"
          placeholder="What does this command do?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update Command' : 'Save Command'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default CommandForm