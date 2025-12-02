import React, { useState } from "react";
import EscapeBoxGame from "./games/EscapeBoxGame";
import ClickSpeedGame from "./games/ClickSpeedGame";
import GameCard from "./components/GameCard";
import StatsBar from "./components/StatsBar";
import "./App.css";

function App() {
  const [selectedGame, setSelectedGame] = useState("escape-box");

  const [stats, setStats] = useState({
    escapeBoxWins: 0,
    escapeBoxLosses: 0,
    clickSpeedBestClicks: 0,
    clickSpeedBestCps: 0,
  });

  const games = [
    {
      id: "escape-box",
      title: "Escape Box",
      description: "Catch the running box before time runs out!",
      emoji: "🏃‍♂️",
      disabled: false,
    },
    {
      id: "click-speed",
      title: "Click Speed Test",
      description: "Click as fast as you can in the given time.",
      emoji: "🖱️",
      disabled: false,
    },
    {
      id: "memory-flip",
      title: "Memory Flip (Coming Soon)",
      description: "Flip cards and match pairs.",
      emoji: "🧠",
      disabled: true,
    },
  ];

  const handleEscapeBoxEnd = (result) => {
    setStats((prev) => ({
      ...prev,
      escapeBoxWins: prev.escapeBoxWins + (result === "win" ? 1 : 0),
      escapeBoxLosses: prev.escapeBoxLosses + (result === "lose" ? 1 : 0),
    }));
  };

  const handleClickSpeedResult = ({ clicks, cps }) => {
    setStats((prev) => ({
      ...prev,
      clickSpeedBestClicks: Math.max(prev.clickSpeedBestClicks, clicks),
      clickSpeedBestCps: Math.max(prev.clickSpeedBestCps, cps),
    }));
  };

  const renderSelectedGame = () => {
    switch (selectedGame) {
      case "escape-box":
        return <EscapeBoxGame onGameEnd={handleEscapeBoxEnd} />;
      case "click-speed":
        return <ClickSpeedGame onResult={handleClickSpeedResult} />;
      default:
        return (
          <div className="game-wrapper">
            <div className="placeholder-game">
              <h2>Coming Soon 👀</h2>
              <p>More mini-games will be added here.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Mini Arcade 🎮</h1>
        <p>Pick a game and have fun!</p>
      </header>

      <div className="app-content">
        <aside className="sidebar">
          <h2 className="sidebar-title">Games</h2>
          <div className="game-list">
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isActive={selectedGame === game.id}
                onSelect={() => !game.disabled && setSelectedGame(game.id)}
              />
            ))}
          </div>
        </aside>

        <main className="game-main">
          <div className="game-main-inner">
            <StatsBar stats={stats} />
            {renderSelectedGame()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;