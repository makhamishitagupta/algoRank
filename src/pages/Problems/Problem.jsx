import React from "react";
import { Link } from "react-router-dom";
import "./Problem.css";

const Problems = () => {
  const problems = [
    { id: 1, title: "Two Sum", difficulty: "Easy", points: 10 },
    { id: 2, title: "Longest Substring Without Repeating", difficulty: "Medium", points: 20 },
    { id: 3, title: "Word Ladder", difficulty: "Hard", points: 30 },
    { id: 4, title: "Binary Tree Zigzag Traversal", difficulty: "Medium", points: 20 },
    { id: 5, title: "LRU Cache", difficulty: "Hard", points: 30 },
  ];

  return (
    <div className="problems-page">
      <h1 className="title">Problems</h1>
      <table className="problems-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Problem</th>
            <th>Difficulty</th>
            <th>Points</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {problems.map((problem) => (
            <tr key={problem.id}>
              <td>{problem.id}</td>
              <td>{problem.title}</td>
              <td>
                <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>
                  {problem.difficulty}
                </span>
              </td>
              <td>{problem.points}</td>
              <td>
                <Link to={`/problems/${problem.id}`}>
                  <button className="btn">Solve</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Problems;
