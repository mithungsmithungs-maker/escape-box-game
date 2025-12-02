// src/components/GameCard.jsx
import React from "react";

function GameCard({ game, isActive, onSelect }) {
  return (
    <button
      className={`game-card ${isActive ? "active" : ""} ${
        game.disabled ? "disabled" : ""
      }`}
      onClick={onSelect}
    >
      <div className="game-card-emoji">{game.emoji}</div>
      <div className="game-card-text">
        <div className="game-card-title">{game.title}</div>
        <div className="game-card-desc">{game.description}</div>
      </div>
    </button>
  );
}

export default GameCard;