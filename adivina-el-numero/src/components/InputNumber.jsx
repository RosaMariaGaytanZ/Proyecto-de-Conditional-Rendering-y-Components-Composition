// src/components/InputNumber.jsx
import React, { useState } from 'react';

export default function InputNumber({ onGuess, disabled }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedNumber = parseInt(inputValue, 10);
    
    if (!isNaN(parsedNumber)) {
      onGuess(parsedNumber);
      setInputValue(''); // Limpia el input para el siguiente intento
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <input
        type="number"
        min="1"
        max="100"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Escribe un número (1-100)"
        disabled={disabled}
        required
      />
      <button type="submit" disabled={disabled}>Probar</button>
    </form>
  );
}