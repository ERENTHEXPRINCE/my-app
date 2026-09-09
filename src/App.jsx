import { useState } from 'react'
import Header from './components/Header'
import CommandForm from './components/CommandForm'
import CommandList from './components/CommandList'
import { useCommands } from './hooks/useCommands'
import './App.css'

function App() {
  const { commands, addCommand, removeCommand, updateCommand } = useCommands()
  const [editingId, setEditingId] = useState(null)

  const editingCommand = editingId ? commands.find((c) => c.id === editingId) : null

  function handleSave(data) {
    if (editingCommand) {
      updateCommand(editingCommand.id, data)
      setEditingId(null)
    } else {
      addCommand(data)
    }
  }

  function handleCancelEdit() {
    setEditingId(null)
  }

  return (
    <div className="app">
      <Header />
      <CommandForm onSave={handleSave} editingCommand={editingCommand} onCancelEdit={handleCancelEdit} />
      <CommandList commands={commands} onEdit={setEditingId} onDelete={removeCommand} />
    </div>
  )
}

export default App
