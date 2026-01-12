import React, { useState, useEffect } from 'react';

export default function App() {
  // État pour stocker la liste des tâches
  const [todos, setTodos] = useState([]);
  // État pour le champ d'entrée
  const [input, setInput] = useState('');
  // État pour gérer l'édition
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');

  // Charger les données du localStorage au montage du composant
  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  // Synchroniser le state React avec le localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // STEP PUSH: Ajouter un prénom à la liste
  const handleAddTodo = () => {
    if (input.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      name: input.trim()
    };

    // Utiliser l'opérateur spread pour ajouter la nouvelle tâche
    setTodos([...todos, newTodo]);
    setInput('');
  };

  // STEP DELETE: Supprimer un prénom de la liste
  const handleDeleteTodo = (id) => {
    // Utiliser filter pour supprimer l'élément avec l'id correspondant
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // STEP UPDATE: Mettre à jour un prénom
  const handleUpdateTodo = (id, newName) => {
    if (newName.trim() === '') return;

    // Utiliser map pour mettre à jour l'élément correspondant
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, name: newName.trim() } : todo
    ));

    setEditingId(null);
    setEditingValue('');
  };

  // Démarrer l'édition d'un élément
  const startEditing = (id, currentName) => {
    setEditingId(id);
    setEditingValue(currentName);
  };

  // Gérer la touche Entrée pendant l'édition
  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter') {
      handleUpdateTodo(id, editingValue);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo List</h1>

      {/* Section STEP PUSH: Ajouter un prénom */}
      <div style={styles.inputSection}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
          placeholder="Entrez un prénom"
          style={styles.input}
        />
        <button onClick={handleAddTodo} style={styles.button}>
          Ajouter
        </button>
      </div>

      {/* Afficher la liste des tâches */}
      <div style={styles.listSection}>
        {todos.length === 0 ? (
          <p style={styles.emptyMessage}>Aucune tâche</p>
        ) : (
          // Utiliser map pour afficher les éléments de la liste
          todos.map((todo) => (
            <div key={todo.id} style={styles.todoItem}>
              {editingId === todo.id ? (
                // Mode édition
                <div style={styles.editMode}>
                  <input
                    type="text"
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, todo.id)}
                    style={styles.editInput}
                    autoFocus
                  />
                  <button
                    onClick={() => handleUpdateTodo(todo.id, editingValue)}
                    style={styles.buttonSmall}
                  >
                    Valider
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    style={{ ...styles.buttonSmall, ...styles.cancelButton }}
                  >
                    Annuler
                  </button>
                </div>
              ) : (
                // Mode affichage
                <div style={styles.displayMode}>
                  <span style={styles.todoName}>{todo.name}</span>
                  <div style={styles.buttonGroup}>
                    <button
                      onClick={() => startEditing(todo.id, todo.name)}
                      style={{ ...styles.buttonSmall, ...styles.editButton }}
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDeleteTodo(todo.id)}
                      style={{ ...styles.buttonSmall, ...styles.deleteButton }}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Styles CSS-in-JS
const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  },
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
  },
  listSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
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
  editMode: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center'
  },
  editInput: {
    flex: 1,
    padding: '8px',
    fontSize: '14px',
    border: '2px solid #2196F3',
    borderRadius: '4px',
    outline: 'none'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px'
  },
  buttonSmall: {
    padding: '8px 12px',
    fontSize: '14px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  editButton: {
    backgroundColor: '#2196F3',
    color: 'white'
  },
  deleteButton: {
    backgroundColor: '#f44336',
    color: 'white'
  },
  cancelButton: {
    backgroundColor: '#999',
    color: 'white'
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#999',
    padding: '20px'
  }
};
