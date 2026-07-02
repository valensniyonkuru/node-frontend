import DeleteButton from './DeleteButton'

export default function ItemList({ items, loading, onEdit, onDelete }) {
  if (loading) {
    return <p style={styles.msg}>Loading…</p>
  }

  if (!items.length) {
    return <p style={styles.msg}>No items yet. Create one above!</p>
  }

  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Created At</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} style={styles.tr}>
              <td style={styles.td}>{item.name}</td>
              <td style={styles.td}>{item.description || '—'}</td>
              <td style={styles.td}>{new Date(item.created_at).toLocaleString()}</td>
              <td style={{ ...styles.td, ...styles.actions }}>
                <button onClick={() => onEdit(item)} style={styles.editBtn}>
                  Edit
                </button>
                <DeleteButton id={item.id} onDelete={onDelete} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const styles = {
  wrapper: { overflowX: 'auto' },
  msg: { color: '#718096', textAlign: 'center', padding: '24px 0' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    textAlign: 'left',
    padding: '10px 14px',
    background: '#edf2f7',
    borderBottom: '2px solid #cbd5e0',
    whiteSpace: 'nowrap',
  },
  tr: { borderBottom: '1px solid #e2e8f0' },
  td: { padding: '10px 14px', verticalAlign: 'middle' },
  actions: { display: 'flex', gap: '8px', alignItems: 'center' },
  editBtn: {
    padding: '4px 12px',
    background: '#3182ce',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
}
