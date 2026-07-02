import { useState, useEffect } from 'react'

export default function ItemForm({ editingItem, onSubmit, onCancel }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name)
      setDescription(editingItem.description || '')
    } else {
      setName('')
      setDescription('')
    }
    setError('')
  }, [editingItem])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Name is required.')
      return
    }
    setError('')
    await onSubmit({ name: name.trim(), description: description.trim() })
    setName('')
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>{editingItem ? 'Edit Item' : 'Create Item'}</h2>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.field}>
        <label style={styles.label}>Name *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Item name"
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
          style={styles.input}
        />
      </div>

      <div style={styles.buttons}>
        <button type="submit" style={styles.submitBtn}>
          {editingItem ? 'Update Item' : 'Create Item'}
        </button>
        {editingItem && (
          <button type="button" onClick={onCancel} style={styles.cancelBtn}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

const styles = {
  form: {
    background: '#fff',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
    marginBottom: '32px',
  },
  heading: { margin: '0 0 16px', fontSize: '1.1rem', color: '#2d3748' },
  error: { color: '#e53e3e', marginBottom: '12px', fontSize: '0.9rem' },
  field: { display: 'flex', flexDirection: 'column', marginBottom: '14px' },
  label: { marginBottom: '4px', fontSize: '0.85rem', color: '#4a5568', fontWeight: 600 },
  input: {
    padding: '8px 12px',
    border: '1px solid #cbd5e0',
    borderRadius: '4px',
    fontSize: '1rem',
    outline: 'none',
  },
  buttons: { display: 'flex', gap: '10px', marginTop: '8px' },
  submitBtn: {
    padding: '8px 20px',
    background: '#38a169',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 600,
  },
  cancelBtn: {
    padding: '8px 20px',
    background: '#a0aec0',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
}
