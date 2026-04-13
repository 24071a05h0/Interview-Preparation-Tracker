const Roadmap = require('../models/Roadmap');

// @desc    Get roadmap progress
// @route   GET /api/roadmap/get
// @access  Private
const getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.find({ userId: req.user._id });
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update roadmap topic status
// @route   PUT /api/roadmap/update
// @access  Private
const updateRoadmap = async (req, res) => {
  const { topic, completed } = req.body;

  try {
    let roadmapEntry = await Roadmap.findOne({ userId: req.user._id, topic });

    if (roadmapEntry) {
      roadmapEntry.completed = completed;
      await roadmapEntry.save();
    } else {
      roadmapEntry = await Roadmap.create({
        userId: req.user._id,
        topic,
        completed
      });
    }

    res.json(roadmapEntry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRoadmap, updateRoadmap };
