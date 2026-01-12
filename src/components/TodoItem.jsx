import React from 'react';

export function TodoItem({ todo, onDelete }) {
  return (
    <div style={styles.todoItem}>
      <div style={styles.displayMode}>
        <span style={styles.todoName}>{todo.name}</span>
        <button
          onClick={() => onDelete(todo.id)}
          style={{ ...styles.buttonSmall, ...styles.deleteButton }}
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

const styles = {
  todoItem: {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  displayMode: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  todoName: {
    fontSize: '16px',
    color: '#333',
    fontWeight: '500'
  },
  buttonSmall: {
    padding: '8px 12px',
    fontSize: '14px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  deleteButton: {
    backgroundColor: '#f44336',
    color: 'white'
  }
};
