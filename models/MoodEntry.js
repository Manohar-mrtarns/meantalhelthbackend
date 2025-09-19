const mongoose = require('mongoose');

const MoodEntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  mood: { type: String, required: true },
  score: { type: Number },
  note: { type: String }
}, { timestamps: true });

MoodEntrySchema.index({ user: 1, date: 1 });

module.exports = mongoose.model('MoodEntry', MoodEntrySchema);
