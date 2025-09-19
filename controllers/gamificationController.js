const asyncHandler = require('express-async-handler');
const User = require('../models/user');

exports.getPoints = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ points: user.points, streak: user.streak, badges: user.badges });
});

exports.add = asyncHandler(async (req, res) => {
  const { points = 0, badge } = req.body;
  const user = await User.findById(req.user._id);
  user.points = (user.points || 0) + points;
  if (badge) user.badges.push({ key: badge.key || badge.title, title: badge.title || badge });
  await user.save();
  res.json(user);
});
