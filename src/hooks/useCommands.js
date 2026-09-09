import { useState } from 'react'

const STORAGE_KEY = 'rice-keeper-commands'

function loadCommands() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveCommands(cmds) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cmds))
  } catch {
    // localStorage full or unavailable — silently ignore
  }
}

export function useCommands() {
  const [commands, setCommands] = useState(loadCommands)

  function persist(updater) {
    setCommands((prev) => {
      const next = updater(prev)
      saveCommands(next)
      return next
    })
  }

  function addCommand({ name, command, description }) {
    const now = new Date().toISOString()
    const newCmd = {
      id: crypto.randomUUID(),
      name,
      command,
      description,
      createdAt: now,
      updatedAt: now,
    }
    persist((prev) => [...prev, newCmd])
  }

  function removeCommand(id) {
    persist((prev) => prev.filter((c) => c.id !== id))
  }

  function updateCommand(id, fields) {
    persist((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, ...fields, updatedAt: new Date().toISOString() } : c
      )
    )
  }

  return { commands, addCommand, removeCommand, updateCommand }
}