import React from 'react';
import Checkbox from './Checkbox';

function TaskList({ list, setList }) {

  function onChangeStatus(changedItem) {
    const updatedList = list.map(item => 
      item.id === changedItem.id ? changedItem : item
    );
    setList(updatedList);
  }

  function onClickRemoveItem() {
    const filteredList = list.filter(item => !item.done);
    setList(filteredList);
  }

  const hasDoneTasks = list.some(item => item.done);

  return (
    <div className="task-list">
      {list.length === 0 ? (
        <p className="empty-msg">No hay tareas 📬</p>
      ) : (
        <ul>
          {list.map(item => (
            <Checkbox 
              key={item.id}
              data={item}
              onChange={onChangeStatus}
            />
          ))}
        </ul>
      )}

      {hasDoneTasks && (
        <button className="clear-btn" onClick={onClickRemoveItem}>
          Eliminar completadas
        </button>
      )}
    </div>
  );
}

export default TaskList;