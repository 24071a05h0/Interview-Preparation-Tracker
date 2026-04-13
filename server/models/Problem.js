const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    required: true,
    enum: ['LeetCode', 'Codeforces', 'HackerRank', 'GeeksforGeeks', 'Other']
  },
  topic: {
    type: String,
    required: true,
    enum: ['DSA', 'DBMS', 'OS', 'CN', 'Aptitude', 'Other']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  dateSolved: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Problem', problemSchema);
