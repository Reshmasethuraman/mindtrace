const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  content: { type: String, required: true },
  mood: { type: String },
  date: { type: Date, default: Date.now },
  sentiment: { type: String },
  polarity: { type: Number }
});

module.exports = mongoose.model('Journal', journalSchema);

