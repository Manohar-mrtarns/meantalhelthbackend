const asyncHandler = require('express-async-handler');
const MoodEntry = require('../models/MoodEntry');
const mongoose = require('mongoose');

exports.getStats = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user._id);
  const days = parseInt(req.query.days) || 30;
  const from = new Date(); from.setDate(from.getDate() - days);

  const agg = await MoodEntry.aggregate([
    { $match: { user: userId, date: { $gte: from } } },
    { $group: { _id: '$mood', count: { $sum: 1 } } }
  ]);

  const counts = {};
  agg.forEach(a => counts[a._id] = a.count);

  // compute streak (simple)
  const entries = await MoodEntry.find({ user: req.user._id, date: { $gte: from } }).sort({ date: -1 });
  let streak = 0;
  let cursor = new Date();
  cursor.setHours(0,0,0,0);
  for (let i=0; i<entries.length; i++) {
    const entryDate = new Date(entries[i].date); entryDate.setHours(0,0,0,0);
    if (+entryDate.getTime() === +cursor.getTime()) {
      streak++; cursor.setDate(cursor.getDate()-1);
    } else if (+entryDate.getTime() < +cursor.getTime()) {
      break;
    }
  }

  res.json({ counts, streak });
});
