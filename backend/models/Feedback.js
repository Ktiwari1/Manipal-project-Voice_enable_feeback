const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
  username: { type: String, required: true },        // 👈 added
  productName: { type: String, required: true },
  feedback: { type: String, required: true },
  metadata: {
    language: String,
    duration: Number,
    userAgent: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Feedback', FeedbackSchema);
