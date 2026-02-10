import React from 'react';

function AddButton({ onClick }) {
  return (
    <button className="add-btn" onClick={onClick}>
      +
    </button>
  );
}

export default AddButton;
