
import React from 'react';

export default function Message({ message, hasWon }) {
  if (!message) return null;

  return (
    <p className={`message ${hasWon ? 'success' : 'hint'}`}>
      {message}
    </p>
  );
}