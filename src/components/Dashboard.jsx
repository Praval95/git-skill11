import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <h1>Welcome to the News Portal</h1>
        <p>Select an option below to fetch and display data.</p>
        <div className="nav-links">
          <Link to="/local-users" className="nav-btn nav-btn-primary">Local Users</Link>
          <Link to="/api-users" className="nav-btn nav-btn-secondary">Users API</Link>
          <Link to="/fake-posts" className="nav-btn nav-btn-accent">Fake API Posts</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
