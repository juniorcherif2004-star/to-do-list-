export function addTodo(todos, name) {
  const newTodo = {
    id: Date.now(),
    name: name.trim()
  };
  return [...todos, newTodo];
}

export function deleteTodo(todos, id) {
  return todos.filter(todo => todo.id !== id);
}

export function updateTodo(todos, id, newName) {
  return todos.map(todo =>
    todo.id === id ? { ...todo, name: newName.trim() } : todo
  );
}
