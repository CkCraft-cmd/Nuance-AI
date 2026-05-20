import React from "react";
import "./Dashboard.css";

const ProfileCard = ({ user }) => {
  return (
    <div className="profile-card">
      <div className="profile-img-container">
        {(user?.name?.charAt(0) || "U").toUpperCase()}
      </div>
      <h2>{user?.name || "Reader"}</h2>
      <p>Avid News Consumer</p>
      <p>{user?.email || user?.phone || "No contact info"}</p>
    </div>
  );
};

export default ProfileCard;
