const mongoose = require('mongoose');

const MeditationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  duration: Number, // seconds or minutes
  mediaUrl: String,
  tags: [String],
}, { timestamps: true });

module.exports = mongoose.model('Meditation', MeditationSchema);
