import React from 'react';

function SearchBar({ searchQuery, onSearchChange, theme, onThemeToggle }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search note..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <span className="search-icon">
        <img src="image3.png" alt="search" />
      </span>
      <button className="btn btn-primary">ALL</button>
      <button className="btn btn-settings" onClick={onThemeToggle}>
        <img 
          src={theme === 'light' ? 'image9.png' : 'image8.png'} 
          alt="theme toggle" 
        />
      </button>
    </div>
  );
}

export default SearchBar;
