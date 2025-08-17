import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [recentWorkouts, setRecentWorkouts] = useState([]);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    completedWorkouts: 0,
    currentStreak: 0
  });

  useEffect(() => {
    fetchRecentWorkouts();
    fetchStats();
  }, []);

  const fetchRecentWorkouts = async () => {
    try {
      const response = await axios.get('/api/workouts');
      setRecentWorkouts(response.data.slice(0, 3)); // Show last 3 workouts
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/workouts');
      const workouts = response.data;
      const completed = workouts.filter(w => w.completed).length;
      
      setStats({
        totalWorkouts: workouts.length,
        completedWorkouts: completed,
        currentStreak: calculateStreak(workouts)
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const calculateStreak = (workouts) => {
    // Simple streak calculation - consecutive completed workouts
    let streak = 0;
    const sortedWorkouts = workouts.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    for (const workout of sortedWorkouts) {
      if (workout.completed) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  return (
    <div>
      <h1>Welcome to Your Fitness Tracker</h1>
      <p>Track your workouts, monitor progress, and stay motivated!</p>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalWorkouts}</div>
          <div className="stat-label">Total Workouts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completedWorkouts}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.currentStreak}</div>
          <div className="stat-label">Current Streak</div>
        </div>
      </div>

      {/* Recent Workouts */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>Recent Workouts</h2>
        {recentWorkouts.length === 0 ? (
          <p>No workouts yet. Start by creating your first workout!</p>
        ) : (
          <div className="workout-grid">
            {recentWorkouts.map((workout) => (
              <div key={workout._id} className="workout-card">
                <span className={`workout-type ${workout.type}`}>
                  {workout.type}
                </span>
                <h3>{workout.title}</h3>
                <p>{workout.description}</p>
                <p>
                  <strong>Exercises:</strong> {workout.exercises.length}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(workout.date).toLocaleDateString()}
                </p>
                {workout.completed && (
                  <span style={{ color: '#27ae60', fontWeight: 'bold' }}>✓ Completed</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => window.location.href = '/workouts'}>
            View All Workouts
          </button>
          <button className="btn btn-success" onClick={() => window.location.href = '/profile'}>
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
