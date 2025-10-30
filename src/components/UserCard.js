import React from "react";
import "./UserCard.css";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-header">
        <div className="avatar">{user.name[0]}</div>
        <h3>{user.name}</h3>
        <p className="username">@{user.username}</p>
      </div>
      <div className="user-details">
        <p>📧 {user.email}</p>
        <p>☎️ {user.phone}</p>
        <p>🌐 {user.website}</p>
        <p>🏠 {user.address.city}</p>
      </div>
    </div>
  );
}

export default UserCard;