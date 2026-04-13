const express = require('express');
const router = express.Router();
const { getRoadmap, updateRoadmap } = require('../controllers/roadmapController');
const { protect } = require('../middleware/authMiddleware');

router.get('/get', protect, getRoadmap);
router.put('/update', protect, updateRoadmap);

module.exports = router;
