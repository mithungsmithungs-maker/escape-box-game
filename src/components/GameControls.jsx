// src/components/GameControls.jsx
import React from "react";

function GameControls({
  difficulty,
  onDifficultyChange,
  durationInput,
  onDurationChange,
  onStart,
  gameActive,
}) {
  return (
    <div className="controls">
      <div>
        <label htmlFor="difficulty">Difficulty:</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => onDifficultyChange(e.target.value)}
          disabled={gameActive}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div>
        <label htmlFor="duration">Time (seconds):</label>
        <input
          type="number"
          id="duration"
          min="5"
          value={durationInput}
          onChange={(e) => onDurationChange(e.target.value)}
          disabled={gameActive}
        />
      </div>

      <button onClick={onStart} disabled={gameActive}>
        Start Game
      </button>
    </div>
  );
}

export default GameControls;