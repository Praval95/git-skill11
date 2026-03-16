import { useState, useEffect } from 'react';
import axios from 'axios';
import './FakePostList.css'; // Optional styling

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterUserId, setFilterUserId] = useState('');

  // Function to fetch posts so we can call it on mount and on Refresh
  const fetchPosts = () => {
    setLoading(true);
    setError(null);
    axios.get('https://dummyjson.com/posts')
      .then((response) => {
        // dummyjson posts shape: { posts: [...] }
        setPosts(response.data.posts);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Get unique user IDs for the dropdown
  const uniqueUserIds = [...new Set(posts.map(post => post.userId))].sort((a,b) => a - b);

  // Filter posts based on selected dropdown value
  const displayedPosts = filterUserId 
    ? posts.filter(p => p.userId.toString() === filterUserId)
    : posts;

  return (
    <div className="post-list-container">
      <h2>Fake API Posts</h2>
      
      <div className="controls">
        <button onClick={fetchPosts} className="btn-refresh" disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>

        <select 
          value={filterUserId} 
          onChange={(e) => setFilterUserId(e.target.value)}
          className="filter-select"
        >
          <option value="">All Users</option>
          {uniqueUserIds.map(uid => (
            <option key={uid} value={uid}>User {uid}</option>
          ))}
        </select>
      </div>

      {loading && posts.length === 0 && <div className="loading">Loading posts...</div>}
      {error && <div className="error">Error loading posts: {error}</div>}

      {!loading && displayedPosts.length === 0 && (
        <p>No posts found for this filter.</p>
      )}

      <ul className="post-list">
        {displayedPosts.map((post) => (
          <li key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <small>User ID: {post.userId}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FakePostList;
