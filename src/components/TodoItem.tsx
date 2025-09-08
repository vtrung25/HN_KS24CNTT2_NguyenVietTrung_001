import React, { useState } from 'react';
import { FaPencil } from "react-icons/fa6";
import { GoTrash } from "react-icons/go";
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
onUpdate: (id: number, text: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    if (editText.trim()) {
    onUpdate(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center gap-2 py-2 px-4 bg-white bg-opacity-20 rounded mb-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="accent-pink-400 w-5 h-5"
      />
      {isEditing ? (
        <input
          className="flex-1 px-2 py-1 rounded text-gray-700"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleUpdate()}
          autoFocus
        />
      ) : (
        <span
          className={`flex-1 textlg ${todo.completed ? 'line-through text-gray-400' : 'text-white'} cursor-pointer`}
          onDoubleClick={() => setIsEditing(true)}
        >
          {todo.text}
        </span>
      )} 
       <button
        className="text-white hover:text-pink-600"
        onClick={() => setIsEditing(true)}
        title="Edit"
      >
        <FaPencil />
      </button>
      <button
        className="text-white hover:text-pink-600"
        onClick={() => onDelete(todo.id)}
        title="Delete"
      >
        <GoTrash />
      </button>
    </div>
  );
};

export default TodoItem;
