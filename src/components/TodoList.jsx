import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ notes, originalNotes, onToggleComplete, onDelete, onEdit }) {
  return (
    <ul className="todo-list">
      {notes.map((note, index) => {
        // Находим реальный индекс в оригинальном массиве
        const originalIndex = originalNotes.findIndex(
          (n, i) => n.text === note.text && n.completed === note.completed && 
          originalNotes.slice(0, i).filter(on => on.text === note.text && on.completed === note.completed).length === 
          notes.slice(0, index).filter(fn => fn.text === note.text && fn.completed === note.completed).length
        );
        
        return (
          <TodoItem
            key={originalIndex}
            note={note}
            onToggleComplete={() => onToggleComplete(originalIndex)}
            onDelete={() => onDelete(originalIndex)}
            onEdit={() => onEdit(originalIndex)}
          />
        );
      })}
    </ul>
  );
}

export default TodoList;
