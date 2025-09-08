import React, { useEffect, useState } from 'react';
import TodoInput from './TodoInput';
import TodoItem from './TodoItem';
import type { Todo } from './TodoItem';
const LOCAL_KEY = 'todos';

const TodolistManager: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [moveDoneToEnd, setMoveDoneToEnd] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(todos));
  }, [todos]);

  const handleAdd = (text: string) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const handleToggle = (id: number) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleUpdate = (id: number, text: string) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text } : todo));
  };

  const sortedTodos = moveDoneToEnd
    ? [...todos.filter(t => !t.completed), ...todos.filter(t => t.completed)]
    : todos;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-300 font-sans">
      <div className="w-full max-w-md p-8 rounded-xl shadow-lg bg-pink-400 bg-opacity-90">
        <h1 className="text-3xl font-bold text-white mb-2">Todo List</h1>
        <p className="text-white text-opacity-80 mb-6">Get things done, one item at a time.</p>

        <div className="mb-4">
          {sortedTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-white text-opacity-80">Move done items at the end?</span>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={moveDoneToEnd}
              onChange={e => setMoveDoneToEnd(e.target.checked)}
              className="accent-pink-500 w-6 h-6"
            />
            <span className="ml-2 text-white">{moveDoneToEnd ? 'On' : 'Off'}</span>
          </label>
        </div>

        <TodoInput onAdd={handleAdd} />
      </div>
    </div>
  );
};

export default TodolistManager;