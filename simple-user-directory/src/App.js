import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch users.');
        const data = await response.json();
        setUsers(data.slice(0, 5));
        setIsLoading(false);
      } catch (err) {
        setError("Failed to fetch users.");
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (isLoading) return <div className="status">Loading users...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <div className="container">
      <h1>User Directory</h1>
      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <div className="user-info">
              <span className="label">Email</span>
              {user.email}
            </div>
            <div className="user-info">
              <span className="label">Company Name</span>
              {user.company.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;