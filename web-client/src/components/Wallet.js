import React, { useEffect, useState, useRef } from 'react';

const Wallet = () => {
  const [userPoints, setUserPoints] = useState(0);
  const [loading, setLoading] = useState(true);
  const lastKnown = useRef(null);

  // Helper to read user from localStorage
  const readLocalUser = () => {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to parse localStorage user', e);
      return null;
    }
  };

  useEffect(() => {
    let mounted = true;

    // Listen for points update events
    const handlePointsUpdate = (event) => {
      if (mounted) {
        const newPoints = event.detail.points;
        setUserPoints(newPoints);
        lastKnown.current = newPoints;
      }
    };
    window.addEventListener('pointsUpdated', handlePointsUpdate);

    const init = async () => {
      // Primary source: localStorage (keeps consistent with Login + CameraScanner)
      const localUser = readLocalUser();
      if (localUser && typeof localUser.points !== 'undefined') {
        setUserPoints(Number(localUser.points) || 0);
        lastKnown.current = localUser.points;
      }

      // If we have a numeric userId, try to refresh from backend user endpoint
      if (localUser && localUser.userId) {
        // some flows store numeric id in userId, check and call backend
        const numericId = Number(localUser.userId);
        if (!Number.isNaN(numericId)) {
          try {
            const res = await fetch(`http://localhost:8080/api/users/${numericId}`);
            if (res.ok) {
              const user = await res.json();
              if (!mounted) return;
              setUserPoints(Number(user.points) || 0);
              // update localStorage to keep consistent
              localStorage.setItem('user', JSON.stringify({ ...localUser, points: Number(user.points) || 0 }));
            }
          } catch (e) {
            // ignore backend refresh errors
            console.warn('Failed to refresh user from backend', e);
          }
        }
      }

      setLoading(false);

      // Poll localStorage for changes (simple approach to reflect updates from Scanner)
      const interval = setInterval(() => {
        const u = readLocalUser();
        if (u && typeof u.points !== 'undefined' && u.points !== lastKnown.current) {
          lastKnown.current = u.points;
          setUserPoints(Number(u.points) || 0);
        }
      }, 1000);

      return () => {
        mounted = false;
        clearInterval(interval);
        window.removeEventListener('pointsUpdated', handlePointsUpdate);
      };
    };

    init();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="wallet">
      <h2>Your Wallet</h2>
      <p>Reward Points: {userPoints}</p>
      <button onClick={() => alert('Redeem points functionality coming soon!')}>Redeem Points</button>
    </div>
  );
};

export default Wallet;