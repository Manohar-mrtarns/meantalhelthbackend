const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
const User = require('../models/user');
const { generateToken } = require('../utils/token');

exports.signup = asyncHandler(async (req, res) => {
  const { name, email, password, anonymous } = req.body;
  if (anonymous) {
    const anon = await User.create({ anonymousId: 'anon_' + Date.now() });
    const token = generateToken(anon);
    return res.json({ token, user: anon });
  }
  if (!email || !password) return res.status(400).json({ message: 'Email & password required' });
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'User exists' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  const token = generateToken(user);
  res.json({ token, user });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: 'Invalid credentials' });
  const token = generateToken(user);
  res.json({ token, user });
});


exports.UserDetails = async(req,res) => {
    const user = req.user;
    return res.json(user)
}