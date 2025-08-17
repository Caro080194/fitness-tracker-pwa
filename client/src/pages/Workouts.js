import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const response = await axios.get('/api/workouts');
      setWorkouts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching workouts:', error);
      setLoading(false);
    }
  };

  const toggleExerciseComplete = async (workoutId, exerciseId) => {
    try {
      const workout = workouts.find(w => w._id === workoutId);
      const updatedExercises = workout.exercises.map(exercise => 
        exercise._id === exerciseId 
          ? { ...exercise, completed: !exercise.completed }
          : exercise
      );

      const updatedWorkout = { ...workout, exercises: updatedExercises };
      
      await axios.put(`/api/workouts/${workoutId}`, updatedWorkout);
      
      setWorkouts(workouts.map(w => 
        w._id === workoutId ? updatedWorkout : w
      ));
    } catch (error) {
      console.error('Error updating exercise:', error);
    }
  };

  const updateExerciseNotes = async (workoutId, exerciseId, notes) => {
    try {
      const workout = workouts.find(w => w._id === workoutId);
      const updatedExercises = workout.exercises.map(exercise => 
        exercise._id === exerciseId 
          ? { ...exercise, notes }
          : exercise
      );

      const updatedWorkout = { ...workout, exercises: updatedExercises };
      
      await axios.put(`/api/workouts/${workoutId}`, updatedWorkout);
      
      setWorkouts(workouts.map(w => 
        w._id === workoutId ? updatedWorkout : w
      ));
    } catch (error) {
      console.error('Error updating notes:', error);
    }
  };

  const markWorkoutComplete = async (workoutId) => {
    try {
      const workout = workouts.find(w => w._id === workoutId);
      const updatedWorkout = { ...workout, completed: true };
      
      await axios.put(`/api/workouts/${workoutId}`, updatedWorkout);
      
      setWorkouts(workouts.map(w => 
        w._id === workoutId ? updatedWorkout : w
      ));
    } catch (error) {
      console.error('Error marking workout complete:', error);
    }
  };

  if (loading) {
    return <div>Loading workouts...</div>;
  }

  return (
    <div>
      <h1>Your Workouts</h1>
      
      {workouts.length === 0 ? (
        <div className="card">
          <p>No workouts available. Check back later for sample workouts!</p>
        </div>
      ) : (
        <div className="workout-grid">
          {workouts.map((workout) => (
            <div key={workout._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <span className={`workout-type ${workout.type}`}>
                    {workout.type}
                  </span>
                  <h2>{workout.title}</h2>
                  <p>{workout.description}</p>
                </div>
                {workout.completed && (
                  <span style={{ color: '#27ae60', fontWeight: 'bold' }}>✓ Complete</span>
                )}
              </div>

              <div className="exercise-list">
                {workout.exercises.map((exercise) => (
                  <div 
                    key={exercise._id} 
                    className={`exercise-item ${exercise.completed ? 'completed' : ''}`}
                  >
                    <input
                      type="checkbox"
                      className="exercise-checkbox"
                      checked={exercise.completed}
                      onChange={() => toggleExerciseComplete(workout._id, exercise._id)}
                    />
                    
                    <div className="exercise-details">
                      <div className="exercise-name">{exercise.name}</div>
                      <div className="exercise-specs">
                        {exercise.sets && `${exercise.sets} sets`}
                        {exercise.reps && ` × ${exercise.reps} reps`}
                        {exercise.weight && ` @ ${exercise.weight}`}
                        {exercise.duration && ` for ${exercise.duration}`}
                      </div>
                      
                      <div className="exercise-notes">
                        <textarea
                          placeholder="Add notes..."
                          value={exercise.notes || ''}
                          onChange={(e) => updateExerciseNotes(workout._id, exercise._id, e.target.value)}
                          onBlur={() => {}} // Save on blur
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {!workout.completed && (
                <button 
                  className="btn btn-success"
                  onClick={() => markWorkoutComplete(workout._id)}
                  style={{ marginTop: '1rem' }}
                >
                  Mark Workout Complete
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Workouts;
