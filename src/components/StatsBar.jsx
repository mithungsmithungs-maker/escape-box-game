// src/components/StatsBar.jsx
import React from "react";

function StatsBar({ stats }) {
  const {
    escapeBoxWins,
    escapeBoxLosses,
    clickSpeedBestClicks,
    clickSpeedBestCps,
  } = stats;

  return (
    <div className="stats-bar">
      <div className="stats-section">
        <h3>Escape Box</h3>
        <p>
          Wins: <strong>{escapeBoxWins}</strong> | Losses:{" "}
          <strong>{escapeBoxLosses}</strong>
        </p>
      </div>

      <div className="stats-section">
        <h3>Click Speed</h3>
        <p>
          Best Clicks: <strong>{clickSpeedBestClicks}</strong> | Best CPS:{" "}
          <strong>{clickSpeedBestCps.toFixed(2)}</strong>
        </p>
      </div>
    </div>
  );
}

export default StatsBar;