const Problem = require('../models/Problem');
const User = require('../models/User');
// Helper to calculate streak from all historical problems
const calculateAndUpdateStreak = async (userId) => {
  const allProblems = await Problem.find({ userId }).sort({ dateSolved: 1 });
  const user = await User.findById(userId);
  if (!user) return;

  if (allProblems.length === 0) {
    user.currentStreak = 0;
    user.longestStreak = 0;
    await user.save();
    return;
  }

  // Extract unique days
  const uniqueDays = [...new Set(allProblems.map(p => {
    const d = new Date(p.dateSolved);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }))].sort((a, b) => a - b);

  let tempStreak = 0;
  let maxStreak = 0;
  let lastDay = null;

  for (const dayTime of uniqueDays) {
    if (!lastDay) {
      tempStreak = 1;
    } else {
      const diffDays = Math.round((dayTime - lastDay) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        tempStreak += 1;
      } else if (diffDays > 1) {
        tempStreak = 1;
      }
    }
    if (tempStreak > maxStreak) {
      maxStreak = tempStreak;
    }
    lastDay = dayTime;
  }

  // Calculate current streak based on today
  let currentStreak = 0;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  
  if (lastDay) {
    const diffFromToday = Math.round((now.getTime() - lastDay) / (1000 * 60 * 60 * 24));
    if (diffFromToday === 0 || diffFromToday === 1) {
      // The streak is still alive
      currentStreak = tempStreak;
    } else {
      // Streak broken
      currentStreak = 0;
    }
  }

  user.currentStreak = currentStreak;
  if (maxStreak > user.longestStreak) {
    user.longestStreak = maxStreak;
  }
  
  // Only update lastActive if they solved a problem today (or if we just want to update it to now)
  user.lastActive = new Date(); 
  await user.save();
};
// @desc    Get all problems for a user
// @route   GET /api/problems/get
// @access  Private
const getProblems = async (req, res) => {
  try {
    const problems = await Problem.find({ userId: req.user._id }).sort({ dateSolved: -1 });
    res.json(problems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a problem
// @route   POST /api/problems/add
// @access  Private
const addProblem = async (req, res) => {
  const { title, platform, topic, difficulty, notes } = req.body;

  try {
    const problem = new Problem({
      userId: req.user._id,
      title,
      platform,
      topic,
      difficulty,
      notes,
      dateSolved: Date.now()
    });

    const createdProblem = await problem.save();
    
    // Update User Streak robustly
    await calculateAndUpdateStreak(req.user._id);

    res.status(201).json(createdProblem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a problem
// @route   PUT /api/problems/update/:id
// @access  Private
const updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (problem) {
      if (problem.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'User not authorized' });
      }

      problem.title = req.body.title || problem.title;
      problem.platform = req.body.platform || problem.platform;
      problem.topic = req.body.topic || problem.topic;
      problem.difficulty = req.body.difficulty || problem.difficulty;
      problem.notes = req.body.notes !== undefined ? req.body.notes : problem.notes;

      const updatedProblem = await problem.save();
      
      // Update streak in case dateSolved was affected (though it usually isn't)
      await calculateAndUpdateStreak(req.user._id);
      
      res.json(updatedProblem);
    } else {
      res.status(404).json({ message: 'Problem not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a problem
// @route   DELETE /api/problems/delete/:id
// @access  Private
const deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (problem) {
      if (problem.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'User not authorized' });
      }

      await Problem.deleteOne({ _id: req.params.id });
      
      // Recalculate streak after deletion
      await calculateAndUpdateStreak(req.user._id);

      res.json({ message: 'Problem removed' });
    } else {
      res.status(404).json({ message: 'Problem not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProblems,
  addProblem,
  updateProblem,
  deleteProblem,
  calculateAndUpdateStreak
};
