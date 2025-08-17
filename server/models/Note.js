const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  workoutId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workout', required: true },
  exerciseId: { type: mongoose.Schema.Types.ObjectId, required: true },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now }
}, {
  timestamps: true
});

module.exports = mongoose.model('Note', noteSchema);
