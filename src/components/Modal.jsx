import React, { useState, useEffect, useRef } from 'react';

const popularWords = ["work", "home", "school", "office", "book", "task", "note", "idea", "plan", "event"];

function Modal({ isOpen, onClose, onSubmit, initialValue = '' }) {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setInputValue(initialValue);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    } else {
      setInputValue('');
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [isOpen, initialValue]);

  const loadSuggestions = async (query) => {
    if (!query.trim()) {
      // Показываем популярные слова
      setSuggestions(popularWords.slice(0, 5));
      setShowSuggestions(true);
      return;
    }

    try {
      const response = await fetch(`https://api.datamuse.com/sug?s=${query}`);
      const data = await response.json();
      setSuggestions(data.slice(0, 5).map(item => item.word));
      setShowSuggestions(true);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    loadSuggestions(value);
  };

  const handleMouseEnter = () => {
    loadSuggestions(inputValue);
  };

  const handleSuggestionClick = (word) => {
    setInputValue(word);
    setSuggestions([]);
    setShowSuggestions(false);
    handleSubmit(word);
  };

  const handleSubmit = (text = inputValue) => {
    const trimmedText = text.trim();
    if (trimmedText) {
      onSubmit(trimmedText);
      setInputValue('');
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleModalClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal active" onClick={handleModalClick}>
      <div className="modal-content">
        <h2 className="modal-title">NEW NOTE</h2>
        <div style={{ position: 'relative' }}>
          <input
            ref={inputRef}
            type="text"
            className="modal-input"
            placeholder="Input your note..."
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            onMouseEnter={handleMouseEnter}
          />
          
          {showSuggestions && suggestions.length > 0 && (
            <div id="suggestionsContainer">
              {suggestions.map((word, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(word)}
                >
                  {word}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            CANCEL
          </button>
          <button className="btn btn-primary" onClick={() => handleSubmit()}>
            APPLY
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
