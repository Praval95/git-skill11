import { useState, useEffect } from 'react';
import './LocalUserList.css'; // Optional: We will add CSS styling later

function LocalUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch from the public folder
    fetch('/users.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading local users...</div>;
  if (error) return <div className="error">Error loading local users: {error}</div>;

  return (
    <div className="user-list-container">
      <h2>Local Users Directory</h2>
      {users.length === 0 ? (
        <p>No local users found.</p>
      ) : (
        <ul className="user-list">
          {users.map((user) => (
            <li key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LocalUserList;
