import React, { useState } from 'react';

function FormTodo({ handleAddItem }) {
  const [description, setDescription] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    
    if (description.trim() === '') return;

    const newItem = {
      id: Date.now(),
      description: description.trim(),
      done: false
    };

    handleAddItem(newItem);
    setDescription('');
  }

  return (
    <form onSubmit={handleSubmit} className="input-group">
      <input 
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Escribe una tarea..."
      />
      <button type="submit" disabled={!description.trim()}>
        Añadir
      </button>
    </form>
  );
}

export default FormTodo;