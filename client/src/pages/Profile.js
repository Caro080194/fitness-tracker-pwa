import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
  const [measurements, setMeasurements] = useState([]);
  const [newMeasurement, setNewMeasurement] = useState({
    type: 'weight',
    name: '',
    value: '',
    unit: '',
    notes: ''
  });

  useEffect(() => {
    fetchMeasurements();
  }, []);

  const fetchMeasurements = async () => {
    try {
      const response = await axios.get('/api/measurements');
      setMeasurements(response.data);
    } catch (error) {
      console.error('Error fetching measurements:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/measurements', newMeasurement);
      setMeasurements([response.data, ...measurements]);
      setNewMeasurement({
        type: 'weight',
        name: '',
        value: '',
        unit: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error adding measurement:', error);
    }
  };

  const groupedMeasurements = measurements.reduce((groups, measurement) => {
    const key = measurement.type;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(measurement);
    return groups;
  }, {});

  return (
    <div>
      <h1>Profile & Measurements</h1>
      
      {/* Add New Measurement Form */}
      <form onSubmit={handleSubmit} className="measurement-form">
        <h2>Add New Measurement</h2>
        
        <div className="form-row">
          <div className="form-group">
            <label>Type</label>
            <select
              className="form-control"
              value={newMeasurement.type}
              onChange={(e) => setNewMeasurement({...newMeasurement, type: e.target.value})}
            >
              <option value="weight">Weight</option>
              <option value="max_lift">Max Lift</option>
              <option value="run_time">Run Time</option>
              <option value="benchmark">Benchmark</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Body Weight, Deadlift 1RM, 5K Time"
              value={newMeasurement.name}
              onChange={(e) => setNewMeasurement({...newMeasurement, name: e.target.value})}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Value</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., 180, 315, 22:30"
              value={newMeasurement.value}
              onChange={(e) => setNewMeasurement({...newMeasurement, value: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Unit</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., lbs, kg, minutes"
              value={newMeasurement.unit}
              onChange={(e) => setNewMeasurement({...newMeasurement, unit: e.target.value})}
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Notes</label>
          <textarea
            className="form-control"
            placeholder="Optional notes..."
            value={newMeasurement.notes}
            onChange={(e) => setNewMeasurement({...newMeasurement, notes: e.target.value})}
          />
        </div>
        
        <button type="submit" className="btn btn-success">Add Measurement</button>
      </form>

      {/* Measurements by Type */}
      {Object.keys(groupedMeasurements).map((type) => (
        <div key={type} className="card">
          <h2>{type.replace('_', ' ').toUpperCase()}</h2>
          
          {groupedMeasurements[type].length === 0 ? (
            <p>No {type} measurements yet.</p>
          ) : (
            <div className="stats-grid">
              {groupedMeasurements[type].map((measurement) => (
                <div key={measurement._id} className="stat-card">
                  <div className="stat-value">
                    {measurement.value} {measurement.unit}
                  </div>
                  <div className="stat-label">{measurement.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#999', marginTop: '0.5rem' }}>
                    {new Date(measurement.date).toLocaleDateString()}
                  </div>
                  {measurement.notes && (
                    <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
                      {measurement.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {measurements.length === 0 && (
        <div className="card">
          <p>No measurements recorded yet. Start by adding your first measurement above!</p>
        </div>
      )}
    </div>
  );
};

export default Profile;
