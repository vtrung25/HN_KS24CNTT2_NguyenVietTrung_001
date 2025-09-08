import React, { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <div className="flex items-center gap-2 mt-4">
      <input
        type="text"
        className="flex-1 px-4 py-2 rounded bg-white text-gray-700 focus:outline-none"
        placeholder="Add to the todo list"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleAdd()}
      />
      <button
        className="px-4 py-2 bg-pink-400 text-white rounded hover:bg-pink-500 font-semibold"
        onClick={handleAdd}
      >
        ADD ITEM
      </button>
    </div>
  );
};

export default TodoInput;
