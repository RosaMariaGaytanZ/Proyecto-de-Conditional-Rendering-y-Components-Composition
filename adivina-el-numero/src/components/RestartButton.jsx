// src/components/RestartButton.jsx
import React from 'react';

export default function RestartButton({ onRestart }) {
  return (
    <button className="restart-btn" onClick={onRestart}>
      🔄 Jugar de nuevo
    </button>
  );
}