// src/components/GameArea.jsx
import React from "react";

function GameArea({
  gameAreaRef,
  boxRef,
  difficulty,
  gameActive,
  onBoxHover,
  onBoxClick,
}) {
  let difficultySizeClass = "";
  if (difficulty === "medium") difficultySizeClass = "medium-size";
  if (difficulty === "hard") difficultySizeClass = "hard-size";

  const handleTouchStart = (e) => {
    e.preventDefault();
    onBoxClick();
  };

  return (
    <div id="gameArea" ref={gameAreaRef}>
      <div
        id="escapeBox"
        ref={boxRef}
        className={difficultySizeClass}
        onMouseEnter={onBoxHover}
        onClick={onBoxClick}
        onTouchStart={handleTouchStart}
      >
        {gameActive ? "Catch Me!" : "Tap to Start"}
      </div>
    </div>
  );
}

export default GameArea;