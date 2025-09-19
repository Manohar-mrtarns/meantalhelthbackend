const mongoose = require('mongoose');

const BadgeSchema = new mongoose.Schema({
  key: String,
  title: String,
  awardedAt: { type: Date, default: Date.now }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, unique: true, sparse: true },
  password: { type: String },
  anonymousId: { type: String },
  streak: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
  badges: { type: [BadgeSchema], default: [] },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
