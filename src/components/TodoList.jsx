import React from 'react';
import { TodoItem } from './TodoItem';

export function TodoList({ todos, onDelete }) {
  return (
    <div style={styles.listSection}>
      {todos.length === 0 ? (
        <p style={styles.emptyMessage}>Aucune tâche</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

const styles = {
  listSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#999',
    padding: '20px'
  }
};
