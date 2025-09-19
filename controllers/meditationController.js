const asyncHandler = require('express-async-handler');
const Meditation = require('../models/Meditation');

exports.list = asyncHandler(async (req, res) => {
  const q = req.query.q || '';
  const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
  const items = await Meditation.find(filter).limit(50);
  res.json(items);
});

exports.get = asyncHandler(async (req, res) => {
  const item = await Meditation.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

exports.create = asyncHandler(async (req, res) => {
  const { title, description, duration, mediaUrl, tags } = req.body;
  const m = await Meditation.create({ title, description, duration, mediaUrl, tags });
  res.json(m);
});
