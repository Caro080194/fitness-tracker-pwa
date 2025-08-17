const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: { type: Number, default: 1 },
  reps: { type: String }, // e.g., "10", "AMRAP", "5-8"
  weight: { type: String }, // e.g., "bodyweight", "135 lbs"
  duration: { type: String }, // e.g., "30 seconds", "2 miles"
  completed: { type: Boolean, default: false },
  notes: { type: String, default: '' }
});

const workoutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['strength', 'running'], required: true },
  description: { type: String },
  exercises: [exerciseSchema],
  date: { type: Date, default: Date.now },
  completed: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.model('Workout', workoutSchema);
