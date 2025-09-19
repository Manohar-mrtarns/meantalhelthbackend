const asyncHandler = require('express-async-handler');
const MoodEntry = require('../models/MoodEntry');
const User = require('../models/user');

exports.addMood = asyncHandler(async (req, res) => {
    const user = req.user;
    const { mood, score, note } = req.body;
    console.log(mood,note)
    // ensure only one entry per day per user? Here we save entry; you can enforce logic as needed
    const entry = await MoodEntry.create({ user: user._id, mood, score, note });
    // update streak and points
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
    // check if user had entry yesterday
    const hadYesterday = await MoodEntry.findOne({ user: user._id, date: { $gte: yesterday, $lt: new Date(yesterday.getTime() + 24 * 60 * 60 * 1000) } });
    if (hadYesterday) user.streak = (user.streak || 0) + 1;
    else user.streak = 1;
    user.points = (user.points || 0) + 5;
    await user.save();
    res.json({ entry, streak: user.streak, points: user.points });
});

exports.getHistory = asyncHandler(async (req, res) => {
    console.log("vhjhvhj")
    const days = parseInt(req.query.days) || 30;
    const from = new Date(); from.setDate(from.getDate() - days);
    const data = await MoodEntry.find({ user: req.user._id, date: { $gte: from } }).sort({ date: 1 });
    res.json(data);
});

exports.getToday = asyncHandler(async (req, res) => {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const entry = await MoodEntry.findOne({ user: req.user._1d || req.user._id, date: { $gte: start, $lte: end } });
    res.json(entry);
});
