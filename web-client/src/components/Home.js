import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            const parsed = JSON.parse(userData);
            // Fetch fresh profile to ensure latest points
            fetch(`http://localhost:8080/api/users/${parsed.userId}`)
                .then(res => res.ok ? res.json() : Promise.reject('Failed to load profile'))
                .then(profile => {
                    const normalized = {
                        userId: profile.id,
                        email: profile.email,
                        name: profile.name,
                        points: Number(profile.points || 0)
                    };
                    localStorage.setItem('user', JSON.stringify(normalized));
                    setUser(normalized);
                })
                .catch(() => setUser(parsed));
        } else {
            window.location.href = '/';
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        window.location.href = '/';
    };

    if (!user) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading your green profile...</p>
            </div>
        );
    }

    return (
        <div className="home-container">
            <header className="home-header">
                <div className="header-content">
                    <h1 className="brand-text">🌱 GreenDrop</h1>
                    <div className="user-info">
                        <span className="user-welcome">Welcome, {user.name}!</span>
                        <div className="points-display">
                            <span className="points-icon">⭐</span>
                            <span className="points-value">{user.points}</span>
                            <span className="points-label">points</span>
                        </div>
                        <button onClick={handleLogout} className="logout-button">Logout</button>
                    </div>
                </div>
            </header>

            <main className="home-main">
                <section className="hero-section">
                    <h2>Making Recycling Rewarding</h2>
                    <p className="hero-description">
                        Turn your recycling habits into rewards with GreenDrop. 
                        Every bottle you recycle brings us closer to a sustainable future.
                    </p>
                </section>

                <section className="home-section">
                    <h3 className="section-title">How It Works</h3>
                    <p className="section-subtitle">
                        Three simple steps to start your green journey
                    </p>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h4>Scan & Earn</h4>
                            <p>Just scan your recyclable bottles and earn points instantly</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💰</div>
                            <h4>Collect Rewards</h4>
                            <p>Watch your points grow in your digital eco-wallet</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h4>Compete & Win</h4>
                            <p>Join the leaderboard and become a recycling champion</p>
                        </div>
                    </div>
                </section>

                <section className="home-section">
                    <h3 className="section-title">Quick Actions</h3>
                    <div className="action-buttons">
                        <Link to="/scanner" className="action-button primary">
                            <span className="button-icon">📷</span>
                            <div>
                                <h4>Scan Bottles</h4>
                                <p>Start scanning and earning points</p>
                            </div>
                        </Link>
                        
                        <Link to="/wallet" className="action-button">
                            <span className="button-icon">💳</span>
                            <div>
                                <h4>My Wallet</h4>
                                <p>View your points and rewards</p>
                            </div>
                        </Link>
                        
                        <Link to="/leaderboard" className="action-button">
                            <span className="button-icon">🏆</span>
                            <div>
                                <h4>Leaderboard</h4>
                                <p>See how you rank against others</p>
                            </div>
                        </Link>
                    </div>
                </section>

                <section className="stats-section">
                    <h3>Your Impact</h3>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">{user.points || 0}</div>
                            <div className="stat-label">Points Earned</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">🌍</div>
                            <div className="stat-label">Making a Difference</div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;