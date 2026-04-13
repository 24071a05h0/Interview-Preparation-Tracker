const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// Ensure a user can only have one roadmap entry per topic
roadmapSchema.index({ userId: 1, topic: 1 }, { unique: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);
