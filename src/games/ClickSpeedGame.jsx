// src/games/ClickSpeedGame.jsx
import React, { useState, useRef, useEffect } from "react";

function ClickSpeedGame({ onResult }) {
  const [duration, setDuration] = useState(5);
  const [timeLeft, setTimeLeft] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [resultMsg, setResultMsg] = useState(
    "Choose time and press Start. Then click as fast as you can!"
  );

  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startGame = () => {
    let d = parseInt(duration, 10);
    if (isNaN(d) || d <= 0) d = 5;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setClicks(0);
    setTimeLeft(d);
    setGameActive(true);
    setResultMsg("Click, click, click! 🖱️");

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          finishGame(d);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const finishGame = (gameDuration) => {
    setGameActive(false);
    const cps = gameDuration > 0 ? clicks / gameDuration : 0;
    const finalCps = isNaN(cps) ? 0 : cps;
    const msg = `Time's up! You clicked ${clicks} times (${finalCps.toFixed(
      2
    )} clicks/sec).`;
    setResultMsg(msg);

    onResult && onResult({ clicks, cps: finalCps });
  };

  const handleClick = () => {
    if (!gameActive) return;
    setClicks((c) => c + 1);
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    handleClick();
  };

  return (
    <div className="game-wrapper click-speed-wrapper">
      <h2 className="game-title">Click Speed Test 🖱️</h2>

      <div className="click-controls">
        <label htmlFor="cs-duration">Duration (seconds):</label>
        <select
          id="cs-duration"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          disabled={gameActive}
        >
          <option value={5}>5s</option>
          <option value={10}>10s</option>
          <option value={15}>15s</option>
        </select>

        <button onClick={startGame} disabled={gameActive}>
          Start
        </button>
      </div>

      <div className="click-info">
        <p>
          Time left: <strong>{timeLeft}</strong> s
        </p>
        <p>
          Clicks: <strong>{clicks}</strong>
        </p>
      </div>

      <div className="click-area">
        <button
          className={`click-button ${gameActive ? "active" : ""}`}
          onClick={handleClick}
          onTouchStart={handleTouchStart}
        >
          {gameActive ? "CLICK!" : "Press Start First"}
        </button>
      </div>

      <p className="click-result">{resultMsg}</p>
    </div>
  );
}

export default ClickSpeedGame;