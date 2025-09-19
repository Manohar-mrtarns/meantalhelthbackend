const mongoose = require('mongoose');

const ForumPostSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  pseudoName: String,
  content: { type: String, required: true },
  likes: { type: Number, default: 0 },
  comments: [
    {
      pseudoName: String,
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
}, { timestamps: true });

module.exports = mongoose.model('ForumPost', ForumPostSchema);
