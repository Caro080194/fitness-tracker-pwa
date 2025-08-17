const express = require('express');
const router = express.Router();
const Measurement = require('../models/Measurement');

// GET all measurements
router.get('/', async (req, res) => {
  try {
    const measurements = await Measurement.find().sort({ createdAt: -1 });
    res.json(measurements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET measurements by type
router.get('/type/:type', async (req, res) => {
  try {
    const measurements = await Measurement.find({ type: req.params.type }).sort({ createdAt: -1 });
    res.json(measurements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new measurement
router.post('/', async (req, res) => {
  try {
    const measurement = new Measurement(req.body);
    const savedMeasurement = await measurement.save();
    res.status(201).json(savedMeasurement);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update measurement
router.put('/:id', async (req, res) => {
  try {
    const measurement = await Measurement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!measurement) {
      return res.status(404).json({ error: 'Measurement not found' });
    }
    res.json(measurement);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE measurement
router.delete('/:id', async (req, res) => {
  try {
    const measurement = await Measurement.findByIdAndDelete(req.params.id);
    if (!measurement) {
      return res.status(404).json({ error: 'Measurement not found' });
    }
    res.json({ message: 'Measurement deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
