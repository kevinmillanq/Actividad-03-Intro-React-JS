import React, { useState } from 'react';
import FormTodo from './FormTodo';
import TaskList from './TaskList';

function Container() {

  const [list, setList] = useState([]);

  function handleAddItem(newItem) {
    setList([...list, newItem]);
  }

  return (
    <div className="container">
      <h1>📋 Mis tareas</h1>
      <FormTodo handleAddItem={handleAddItem} />
      <TaskList list={list} setList={setList} />
    </div>
  );
}

export default Container;