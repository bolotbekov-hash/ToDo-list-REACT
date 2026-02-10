import React from 'react';

function TodoItem({ note, onToggleComplete, onDelete, onEdit }) {
  return (
    <li className={`todo-item ${note.completed ? 'completed' : ''}`}>
      <div 
        className={`checkbox ${note.completed ? 'checked' : ''}`}
        onClick={onToggleComplete}
      />
      <span className="todo-text">{note.text}</span>
      <div className="todo-actions">
        <button className="icon-btn" onClick={onEdit}>
          <img src="image5.png" alt="edit" />
        </button>
        <button className="icon-btn" onClick={onDelete}>
          <img src="image6.png" alt="delete" />
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
