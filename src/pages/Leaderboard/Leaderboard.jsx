import React, { useState } from "react";
import "./Leaderboard.css";

const Leaderboard = () => {
  const [players] = useState([
    { name: "Alice", score: 250 },
    { name: "Bob", score: 200 },
    { name: "Charlie", score: 180 },
    { name: "David", score: 160 },
    { name: "Eva", score: 140 },
    { name: "Frank", score: 120 },
  ]);

  return (
    <div className="leaderboard-container">
      {/* Main Content */}
      <main className="leaderboard-content">
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Person</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, index) => (
              <tr
                key={index}
                className={
                  index === 0
                    ? "gold"
                    : index === 1
                    ? "silver"
                    : index === 2
                    ? "bronze"
                    : ""
                }
              >
                <td>{index + 1}</td>
                <td>{player.name}</td>
                <td>{player.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default Leaderboard;
