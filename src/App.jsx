import { useState, useEffect, useCallback } from 'react'
import * as api from './api/itemsApi'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingItem, setEditingItem] = useState(null)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.getAll()
      setItems(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load items.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  const handleSubmit = async (formData) => {
    try {
      if (editingItem) {
        await api.update(editingItem.id, formData)
      } else {
        await api.create(formData)
      }
      setEditingItem(null)
      await fetchItems()
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.remove(id)
      await fetchItems()
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed.')
    }
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Items Manager</h1>
      </header>

      <main style={styles.main}>
        {error && (
          <div style={styles.errorBanner}>
            {error}
            <button onClick={() => setError('')} style={styles.dismissBtn}>✕</button>
          </div>
        )}

        <ItemForm
          editingItem={editingItem}
          onSubmit={handleSubmit}
          onCancel={() => setEditingItem(null)}
        />

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            All Items {!loading && `(${items.length})`}
          </h2>
          <ItemList
            items={items}
            loading={loading}
            onEdit={setEditingItem}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#f7fafc', fontFamily: 'system-ui, sans-serif' },
  header: {
    background: '#2b6cb0',
    color: '#fff',
    padding: '16px 32px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
  },
  title: { margin: 0, fontSize: '1.5rem', fontWeight: 700 },
  main: { maxWidth: '900px', margin: '0 auto', padding: '32px 16px' },
  errorBanner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#fff5f5',
    border: '1px solid #fc8181',
    color: '#c53030',
    borderRadius: '6px',
    padding: '10px 16px',
    marginBottom: '20px',
  },
  dismissBtn: {
    background: 'none',
    border: 'none',
    color: '#c53030',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  section: {
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
    padding: '24px',
  },
  sectionTitle: { margin: '0 0 16px', fontSize: '1.1rem', color: '#2d3748' },
}
