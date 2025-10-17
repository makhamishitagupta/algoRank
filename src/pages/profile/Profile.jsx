import React, { useState } from "react";
import "./Profile.css";
import { auth } from "../../config/firebase";
import { signOut } from "firebase/auth";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // 👇 get user info directly from Firebase Auth
  const user = auth.currentUser;

  const logout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      window.location.href = "/auth"; // redirect to login page
    } catch (error) {
      console.error("Error signing out:", error);
      alert("Error signing out. Check console for details.");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-wrapper">
        <div className="profile-header">
          <img
            src={
              user?.photoURL ||
              "https://ui-avatars.com/api/?name=" +
                (user?.displayName || "User") +
                "&background=1f1f38&color=fff&size=128"
            }
            alt="avatar"
            className="profile-avatar"
          />
          <h2>{user?.displayName || "Guest User"}</h2>
          <p>{user?.email || "No email found"}</p>
        </div>

        <div className="tabs">
          <button
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={activeTab === "activity" ? "active" : ""}
            onClick={() => setActiveTab("activity")}
          >
            Activity
          </button>
          <button
            className={activeTab === "settings" ? "active" : ""}
            onClick={() => setActiveTab("settings")}
          >
            Settings
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "overview" && (
            <div className="overview">
              <div className="stats">
                <div className="stat">
                  <h3>#1</h3>
                  <p>Rank</p>
                </div>
                <div className="stat">
                  <h3>0</h3>
                  <p>Problems Solved</p>
                </div>
                <div className="stat">
                  <h3>0</h3>
                  <p>Score</p>
                </div>
              </div>

              <div className="badges">
                <h4>Achievements</h4>
                <div className="badge-list">
                  <span className="badge">🔥 Newbie</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "activity" && (
            <div className="activity">
              <p>Just logged in with Google</p>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="settings">
              <button className="edit-btn">Edit Profile</button>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
