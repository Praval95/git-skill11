import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import LocalUserList from './components/LocalUserList';
import UserList from './components/UserList';
import FakePostList from './components/FakePostList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="navbar">
          <div className="navbar-logo">
            <Link to="/">📰 NewsPortal</Link>
          </div>
          <nav className="navbar-links">
            <Link to="/">Dashboard</Link>
            <Link to="/local-users">Local Users</Link>
            <Link to="/api-users">API Users</Link>
            <Link to="/fake-posts">Posts</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/local-users" element={<LocalUserList />} />
            <Route path="/api-users" element={<UserList />} />
            <Route path="/fake-posts" element={<FakePostList />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} FSAD Team. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
