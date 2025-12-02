// src/components/StatusBar.jsx
import React from "react";

function StatusBar({ timeRemaining, statusMsg }) {
  return (
    <>
      <div className="info">
        Time left: <span>{timeRemaining}</span> s
      </div>
      <div className="status">{statusMsg}</div>
    </>
  );
}

export default StatusBar;