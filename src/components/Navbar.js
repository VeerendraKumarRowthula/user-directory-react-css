import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>User Directory</h2>
      <a href="https://jsonplaceholder.typicode.com/users" target="_blank" rel="noreferrer">
        API Source
      </a>
    </nav>
  );
}

export default Navbar;