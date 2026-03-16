import { useState, useEffect } from 'react';
import './UserList.css'; // Optional styling for later

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch from JSONPlaceholder');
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

  if (loading) return <div className="loading">Loading API users...</div>;
  if (error) return <div className="error">Error loading API users: {error}</div>;

  return (
    <div className="user-list-container">
      <h2>Users From JSONPlaceholder API</h2>
      {users.length === 0 ? (
        <p>No api users found.</p>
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

export default UserList;
