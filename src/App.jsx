import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import TodoList from './components/TodoList';
import EmptyState from './components/EmptyState';
import AddButton from './components/AddButton';
import Modal from './components/Modal';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [theme, setTheme] = useState('dark');

  // Загрузка заметок и темы при монтировании
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes') || '[]');
    setNotes(savedNotes);

    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
  }, []);

  // Сохранение заметок при изменении
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // Сохранение темы при изменении
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  const addNote = (text) => {
    if (editingNote !== null) {
      // Редактирование существующей заметки
      setNotes(notes.map((note, index) => 
        index === editingNote ? { ...note, text } : note
      ));
      setEditingNote(null);
    } else {
      // Добавление новой заметки
      setNotes([...notes, { text, completed: false }]);
    }
    setIsModalOpen(false);
  };

  const toggleComplete = (index) => {
    setNotes(notes.map((note, i) => 
      i === index ? { ...note, completed: !note.completed } : note
    ));
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  const editNote = (index) => {
    setEditingNote(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  // Фильтрация заметок по поисковому запросу
  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <h1>TO-DO LIST</h1>

        <SearchBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          theme={theme}
          onThemeToggle={toggleTheme}
        />

        {filteredNotes.length === 0 ? (
          <EmptyState />
        ) : (
          <TodoList
            notes={filteredNotes}
            originalNotes={notes}
            onToggleComplete={toggleComplete}
            onDelete={deleteNote}
            onEdit={editNote}
          />
        )}
      </div>

      <AddButton onClick={() => setIsModalOpen(true)} />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={addNote}
        initialValue={editingNote !== null ? notes[editingNote]?.text : ''}
      />
    </div>
  );
}

export default App;
