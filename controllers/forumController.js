const asyncHandler = require('express-async-handler');
const ForumPost = require('../models/ForumPost');

exports.createPost = asyncHandler(async (req, res) => {
  const { content, pseudoName } = req.body;
  const p = await ForumPost.create({ user: req.user._id, content, pseudoName: pseudoName || `User_${Date.now()%10000}` });
  res.json(p);
});

exports.list = asyncHandler(async (req, res) => {
  const posts = await ForumPost.find().sort({ createdAt: -1 }).limit(50);
  res.json(posts);
});

exports.like = asyncHandler(async (req, res) => {
  const p = await ForumPost.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  p.likes = (p.likes || 0) + 1;
  await p.save();
  res.json(p);
});

exports.comment = asyncHandler(async (req, res) => {
  const { text, pseudoName } = req.body;
  const p = await ForumPost.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  p.comments.push({ pseudoName: pseudoName || 'Anon', text });
  await p.save();
  res.json(p);
});
