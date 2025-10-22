import React from 'react';
import { Link, useHistory } from 'react-router-dom';

const Navigation = () => {
  const history = useHistory();
  
  const handleLogout = () => {
    localStorage.removeItem('user');
    history.push('/');
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <span className="brand-emoji">🌱</span>
        <span className="brand-text">GreenDrop</span>
      </div>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/scanner">Scanner</Link>
        <Link to="/wallet">Wallet</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>
    </nav>
  );
};

export default Navigation;