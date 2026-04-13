const express = require('express');
const router = express.Router();
const { getNotes, addNote, updateNote, deleteNote } = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

router.get('/get', protect, getNotes);
router.post('/add', protect, addNote);
router.put('/update/:id', protect, updateNote);
router.delete('/delete/:id', protect, deleteNote);

module.exports = router;
