import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import UserGrid from "./components/UserGrid";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  return (
    <div className="app">
      <Navbar />
      <div className="container">
        <h1 className="title">User Directory</h1>
        <SearchBar value={search} onSearch={handleSearch} />

        {loading ? (
          <p className="loading">Loading users...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          <UserGrid users={filteredUsers} />
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;