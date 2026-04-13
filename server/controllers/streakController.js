const User = require('../models/User');

// @desc    Get user streak
// @route   GET /api/streak/get
// @access  Private
const getStreak = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('currentStreak longestStreak lastActive');
    
    // Check if streak was broken (last active more than 48 hours ago for a daily streak, or end of yesterday)
    // Simplified logic: just return what's in DB. The actual streak update should ideally 
    // happen when a user logs in or adds a problem.
    res.json({
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      lastActive: user.lastActive
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStreak };
