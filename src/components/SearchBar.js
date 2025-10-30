import React from "react";
import "./SearchBar.css";

function SearchBar({ value, onSearch }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search users by name..."
        value={value}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;