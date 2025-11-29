const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// POST /api/feedback
router.post('/', async (req, res) => {
  try {
    const { username, productName, feedback, metadata } = req.body;
    if (!feedback) return res.status(400).json({ error: 'Feedback text required' });

    const newFeedback = new Feedback({ username, productName, feedback, metadata });
    await newFeedback.save();

    res.status(201).json({ message: 'Feedback saved successfully', data: newFeedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/feedback
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
