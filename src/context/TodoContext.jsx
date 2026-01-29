import { createContext, useEffect, useState } from 'react';

export const TodoContext = createContext();

const getLocalTodos = () => {
  const saved = localStorage.getItem('todos');
  return saved ? JSON.parse(saved) : [];
};

const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState(getLocalTodos);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) => {
    if (!title.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        isComplated: false,
      },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isComplated: !t.isComplated } : t))
    );
  };

  const editTodo = (id, newTitle) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
  };

  return (
    <TodoContext.Provider
      value={{ todos, addTodo, deleteTodo, toggleTodo, editTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;
