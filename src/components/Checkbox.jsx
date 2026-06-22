import React, { useState } from 'react';

function Checkbox({ data, onChange }) {
  const { id, description, done } = data;
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(description);

  function handleChange() {
    onChange({ ...data, done: !done });
  }

  function handleDoubleClick() {
    if (!done) {
      setIsEditing(true);
    }
  }

  function handleBlur() {
    setIsEditing(false);
    if (editValue.trim() !== '') {
      onChange({ ...data, description: editValue.trim() });
    } else {
      setEditValue(description);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      handleBlur();
    }
  }

  return (
    <li>
      <span className="task-info">
        <input 
          type="checkbox"
          checked={done}
          onChange={handleChange}
        />
        
        {isEditing ? (
          <input 
            type="text"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span 
            className={done ? 'done' : ''} 
            onDoubleClick={handleDoubleClick}
            style={{ cursor: done ? 'default' : 'pointer' }}
            title="Doble clic para editar"
          >
            {description}
          </span>
        )}
      </span>
    </li>
  );
}

export default Checkbox;