const express = require('express');
const router = express.Router();
const QuizResult = require('../models/QuizResult');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (!req.session.username) {
    return res.redirect('/login');
  }
  next();
};

// Apply authentication to all records routes
router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const results = await QuizResult.find().sort({ date: -1 });
    res.render('records', {
      title: 'Records',
      results: results,
      username: req.session.username,
    });
  } catch (error) {
    console.error('Error fetching records:', error);
    res.render('records', {
      title: 'Records',
      results: [],
      error: 'Failed to fetch records',
      username: req.session.username,
    });
  }
});

// Add delete route
router.delete('/:id', async (req, res) => {
  try {
    // Get the current user's name from session
    const currentUser = req.session.username;

    // Find the record
    const record = await QuizResult.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Check if the record belongs to the current user
    if (record.name !== currentUser) {
      return res
        .status(403)
        .json({
          message: 'Unauthorized: You can only delete your own records',
        });
    }

    // Delete the record
    await QuizResult.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).json({ message: 'Failed to delete record' });
  }
});

module.exports = router;
