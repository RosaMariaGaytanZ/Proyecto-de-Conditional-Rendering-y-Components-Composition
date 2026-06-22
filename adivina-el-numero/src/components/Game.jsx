// src/components/Game.jsx
import React, { useState, useEffect } from 'react';
import InputNumber from './InputNumber';
import Message from './Message';
import RestartButton from './RestartButton';
import './Game.css';

// Función utilitaria para generar el número secreto
const generateRandomNumber = () => Math.floor(Math.random() * 100) + 1;

export default function Game() {
  const [targetNumber, setTargetNumber] = useState(0);
  const [message, setMessage] = useState('');
  const [hasWon, setHasWon] = useState(false);
  const [attempts, setAttempts] = useState(0);

  // Inicializa el juego al montar el componente
  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    setTargetNumber(generateRandomNumber());
    setMessage('¡Suerte! Introduce un número para empezar.');
    setHasWon(false);
    setAttempts(0);
  };

  const handleGuess = (guessedNumber) => {
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (guessedNumber === targetNumber) {
      setMessage(`🎉 ¡Correcto! Lo lograste en ${nextAttempts} intentos.`);
      setHasWon(true);
    } else if (guessedNumber < targetNumber) {
      setMessage('📈 El número secreto es mayor.');
    } else {
      setMessage('📉 El número secreto es menor.');
    }
  };

  return (
    <div className="game-container">
      <h1>🔢 Adivina el Número</h1>
      <p className="subtitle">Hemos pensado un número entre 1 y 100. ¿Podrás adivinarlo?</p>
      
      <InputNumber onGuess={handleGuess} disabled={hasWon} />
      
      <Message message={message} hasWon={hasWon} />

      {hasWon && <RestartButton onRestart={initGame} />}
      
      {attempts > 0 && (
        <p className="attempts-counter">Intentos actuales: <strong>{attempts}</strong></p>
      )}
    </div>
  );
}