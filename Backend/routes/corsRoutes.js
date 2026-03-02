const express = require('express');
const Cors = require('../models/Cors');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Create cors
router.post('/', authMiddleware, async (req, res) => {
  const cors = new Cors(req.body);
  await cors.save();
  res.json(cors);
});

// Get all cors
router.get('/', authMiddleware, async (req, res) => {
  const cors = await Cors.find().populate('assignedTo');
  res.json(cors);
});

// Update cors
router.put('/:id', authMiddleware, async (req, res) => {
  const cors = await Cors.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(cors);
});

module.exports = router;
