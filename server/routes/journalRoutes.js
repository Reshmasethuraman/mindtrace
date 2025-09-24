const express = require('express');
const router = express.Router();
const axios = require('axios');
const Journal = require('../models/Journal'); // adjust path if different

// POST a new journal entry with sentiment analysis
router.post('/', async (req, res) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ message: 'Content is required' });
  }

  try {
    // Call Flask sentiment analysis API
    const sentimentRes = await axios.post('http://localhost:5001/analyze', {
      text: content,
    });

    const { sentiment, polarity } = sentimentRes.data;

    // Save to MongoDB
    const newJournal = new Journal({
      content,
      sentiment,
      polarity,
    });

    await newJournal.save();
    res.status(201).json(newJournal);
  } catch (error) {
    console.error('Error saving journal:', error.message);
    res.status(500).json({ message: 'Server error while saving journal' });
  }
});

// GET all journal entries
router.get('/', async (req, res) => {
  try {
    const journals = await Journal.find().sort({ createdAt: -1 });
    res.json(journals);
  } catch (error) {
    console.error('Error fetching journals:', error.message);
    res.status(500).json({ message: 'Server error while fetching journals' });
  }
});

module.exports = router;






