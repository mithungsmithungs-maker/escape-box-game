// src/games/EscapeBoxGame.jsx
import React, { useRef, useState, useEffect } from "react";
import GameControls from "../components/GameControls";
import StatusBar from "../components/StatusBar";
import GameArea from "../components/GameArea";

const escapeDelayByDifficulty = {
  easy: 180,
  medium: 130,
  hard: 70,
};

function EscapeBoxGame({ onGameEnd }) {
  const boxRef = useRef(null);
  const gameAreaRef = useRef(null);
  const timerRef = useRef(null);
  const escapeTimeoutRef = useRef(null);

  const [difficulty, setDifficulty] = useState("easy");
  const [durationInput, setDurationInput] = useState(15);
  const [gameActive, setGameActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [statusMsg, setStatusMsg] = useState(
    'Select difficulty & time, then press "Start Game". Click the box to win!'
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (escapeTimeoutRef.current) clearTimeout(escapeTimeoutRef.current);
    };
  }, []);

  function moveBoxRandomly() {
    const gameArea = gameAreaRef.current;
    const box = boxRef.current;
    if (!gameArea || !box) return;

    const areaRect = gameArea.getBoundingClientRect();

    const maxX = areaRect.width - box.offsetWidth;
    const maxY = areaRect.height - box.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    box.style.transform = "none";
    box.style.left = `${randomX}px`;
    box.style.top = `${randomY}px`;
  }

  function endGame(won) {
    setGameActive(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (escapeTimeoutRef.current) {
      clearTimeout(escapeTimeoutRef.current);
      escapeTimeoutRef.current = null;
    }

    if (won) {
      setStatusMsg("You won! 🎉");
      onGameEnd && onGameEnd("win");
    } else {
      setStatusMsg("Time's up! You lost. 😢");
      onGameEnd && onGameEnd("lose");
    }
  }

  function startGame() {
    let duration = parseInt(durationInput, 10);
    if (isNaN(duration) || duration <= 0) {
      duration = 15;
      setDurationInput(15);
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (escapeTimeoutRef.current) {
      clearTimeout(escapeTimeoutRef.current);
      escapeTimeoutRef.current = null;
    }

    setGameActive(true);
    setTimeRemaining(duration);
    setStatusMsg("Game started! Try to click the box before it escapes!");

    requestAnimationFrame(() => {
      moveBoxRandomly();
    });

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          endGame(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  function handleBoxHover() {
    if (!gameActive) return;

    if (escapeTimeoutRef.current) {
      clearTimeout(escapeTimeoutRef.current);
      escapeTimeoutRef.current = null;
    }

    const delay = escapeDelayByDifficulty[difficulty] || 300;

    escapeTimeoutRef.current = setTimeout(() => {
      if (gameActive) {
        moveBoxRandomly();
      }
    }, delay);
  }

  function handleBoxClick() {
    if (!gameActive) return;
    endGame(true);
  }

  return (
    <div className="game-wrapper">
      <h2 className="game-title">Escape Box 🏃‍♂️</h2>

      <GameControls
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        durationInput={durationInput}
        onDurationChange={setDurationInput}
        onStart={startGame}
        gameActive={gameActive}
      />

      <StatusBar timeRemaining={timeRemaining} statusMsg={statusMsg} />

      <GameArea
        gameAreaRef={gameAreaRef}
        boxRef={boxRef}
        difficulty={difficulty}
        gameActive={gameActive}
        onBoxHover={handleBoxHover}
        onBoxClick={handleBoxClick}
      />
    </div>
  );
}

export default EscapeBoxGame;