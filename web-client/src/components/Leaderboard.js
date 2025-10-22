import React, { useEffect, useState, useRef } from 'react';

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const pollInterval = useRef(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/users', {
          credentials: 'include'
        });
        if (!response.ok) throw new Error('Failed to fetch leaderboard');
        const users = await response.json();
        // Sort users by points in descending order
        const sortedUsers = users.sort((a, b) => b.points - a.points);
        setLeaderboardData(sortedUsers);
        setError(null);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
        setError("Failed to load leaderboard");
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchLeaderboard();

    // Set up polling every 2 seconds
    pollInterval.current = setInterval(fetchLeaderboard, 2000);

    // Cleanup on unmount
    return () => {
      if (pollInterval.current) {
        clearInterval(pollInterval.current);
      }
    };
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading leaderboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container card">
        <div className="error-icon">⚠️</div>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="hero-section card">
        <div className="hero-content">
          <h1 className="hero-title">🏆 Leaderboard</h1>
          <p className="hero-subtitle">Top Recycling Champions</p>
        </div>
      </section>

      <section className="leaderboard-section">
        <div className="card">
          {leaderboardData.length === 0 ? (
            <div className="empty-state">
              <p>No recycling champions yet. Be the first!</p>
            </div>
          ) : (
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>User</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((user, index) => (
                  <tr key={user.id || user.email} className={`rank-${index + 1}`}>
                    <td>{index + 1}</td>
                    <td>{user.name || user.email}</td>
                    <td>{user.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
};

export default Leaderboard;