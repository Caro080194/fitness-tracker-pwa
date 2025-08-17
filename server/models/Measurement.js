const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['weight', 'max_lift', 'run_time', 'benchmark'], 
    required: true 
  },
  name: { type: String, required: true }, // e.g., "Body Weight", "Deadlift 1RM", "5K Time", "Fran"
  value: { type: String, required: true }, // e.g., "180 lbs", "315 lbs", "22:30", "8:45"
  unit: { type: String }, // e.g., "lbs", "kg", "minutes", "seconds"
  date: { type: Date, default: Date.now },
  notes: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Measurement', measurementSchema);
