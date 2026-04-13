const express = require('express');
const router = express.Router();
const { getProblems, addProblem, updateProblem, deleteProblem } = require('../controllers/problemController');
const { protect } = require('../middleware/authMiddleware');

router.get('/get', protect, getProblems);
router.post('/add', protect, addProblem);
router.put('/update/:id', protect, updateProblem);
router.delete('/delete/:id', protect, deleteProblem);

module.exports = router;
