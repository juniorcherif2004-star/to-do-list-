import React from 'react';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { useLocalStorage } from './hooks/useLocalStorage';
import { addTodo, deleteTodo } from './services/todoService';

export default function App() {
  const [todos, setTodos] = useLocalStorage('todos', []);

  const handleAddTodo = (name) => {
    if (name.trim() === '') return;
    const newTodos = addTodo(todos, name);
    setTodos(newTodos);
  };

  const handleDeleteTodo = (id) => {
    const newTodos = deleteTodo(todos, id);
    setTodos(newTodos);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📋 Todo List</h1>
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoList 
        todos={todos} 
        onDelete={handleDeleteTodo}
      />
    </div>
  );
}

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
  }
};
