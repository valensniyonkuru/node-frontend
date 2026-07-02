export default function DeleteButton({ id, onDelete }) {
  const handleClick = () => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      onDelete(id)
    }
  }

  return (
    <button onClick={handleClick} style={styles.btn}>
      Delete
    </button>
  )
}

const styles = {
  btn: {
    padding: '4px 12px',
    background: '#e53e3e',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
}
