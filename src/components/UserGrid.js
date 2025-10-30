import React from "react";
import UserCard from "./UserCard";
import "./UserGrid.css";

function UserGrid({ users }) {
  if (users.length === 0) {
    return <p className="no-users">No users found.</p>;
  }

  return (
    <div className="user-grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserGrid;