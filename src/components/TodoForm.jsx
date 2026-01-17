import React, { useState } from 'react';

export function TodoForm({ onAddTodo }) {
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (input.trim() === '') return;
    onAddTodo(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }p
  };

  return (
    <div style={styles.inputSection}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Entrez un prénom"
        style={styles.input}
      />
      <button onClick={handleSubmit} style={styles.button}>
        Ajouter
      </button>
    </div>
  );
}

const styles = {
  inputSection: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px'
  },
  input: {
    flex: 1,
    padding: '10px',
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '4px',
    outline: 'none'
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};
