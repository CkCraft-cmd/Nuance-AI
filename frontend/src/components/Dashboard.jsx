import React from "react";
import ProfileCard from "./ProfileCard";
import StatsCard from "./StatsCard";
import Charts from "./Charts";
import "./Dashboard.css";

const Dashboard = ({ user, onLogout, onEditProfile }) => {
  const totalRead = user?.articlesRead || 0;
  const followedCount = user?.topicsFollowing?.length || "All";
  
  return (
    <div className="dashboard-container">
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button onClick={onEditProfile} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: "20px", cursor: "pointer", padding: "4px" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width: 20, height: 20}}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>
      </div>

      <div className="top-section">
        <ProfileCard user={user} />
      </div>

      <div className="stats-section">
        <StatsCard title="Articles Read" value={totalRead} />
        <StatsCard title="Topics Followed" value={followedCount} />
      </div>

      <Charts user={user} />
      
      <button onClick={onLogout} style={{ width: "100%", padding: "14px", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "14px", color: "#f87171", cursor: "pointer", fontWeight: "700", fontSize: "14px", marginTop: "20px" }}>
        Log Out
      </button>
    </div>
  );
};

export default Dashboard;
