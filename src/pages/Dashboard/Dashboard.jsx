import Navbar from "../../components/layout/Navbar";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="dashboard-main">

        {/* Welcome message */}
        <div className="welcome-message">
          <h1>Welcome, UserName 👋</h1>
          <p>Keep pushing, you're ranked <span>#128</span> today!</p>
        </div>

        {/* Progress Section */}
        <div className="progress-section">
          <h2>Your Progress</h2>
          <div className="progress-cards">
            <div className="card">
              <h3>Problems Solved</h3>
              <p>30</p>
            </div>
            <div className="card">
              <h3>Streak</h3>
              <p>24</p>
            </div>
            <div className="card">
              <h3>Points</h3>
              <p>300</p>
            </div>
          </div>
        </div>

        {/* Daily Challenge */}
        <div className="daily-challenge">
          <h2>Daily Challenge</h2>
          <p>Solve 1 problem today to maintain your streak!</p>
          <button className="solve-btn">Solve Now</button>
        </div>

        {/* Leaderboard & Recent Activity Row */}
        <div className="row-section">
          {/* Leaderboard */}
          <div className="leaderboard">
            <h2>Leaderboard</h2>
            <ol>
              <li>Member1 - 500 points</li>
              <li>Member2 - 450 points</li>
              <li>Member3 - 400 points</li>
              <li>Member4 - 350 points</li>
              <li>Member5 - 300 points</li>
            </ol>
          </div>

          {/* Recent Activity */}
          <div className="recent-activity">
            <h2>Recent Activity</h2>
            <div className="activity-item">
              <h3>Two Sum</h3>
              <p>Python  <span>Accepted ✅</span></p>
            </div>
            <div className="activity-item">
              <h3>Reverse Linked List</h3>
              <p>Java  <span>Accepted ✅</span></p>
            </div>
            <div className="activity-item">
              <h3>Valid Parentheses</h3>
              <p>JavaScript  <span>Accepted ✅</span></p>
            </div>
          </div>
        </div>

      </main>
    </>
  );
}

export default Dashboard;
