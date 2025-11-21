const express = require('express');
const router = express.Router();
const axios = require('axios');
const QuizResult = require('../models/QuizResult');

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (!req.session.username) {
    return res.redirect('/login');
  }
  next();
};

// Apply authentication to all quiz routes
router.use(requireAuth);

router.get('/questions', async (req, res) => {
  const numQuestions = req.query.numQuestions;
  const category = req.query.category;
  const url = `https://opentdb.com/api.php?amount=${numQuestions}&category=${category}&type=multiple`;

  try {
    const response = await axios.get(url);
    res.json(response.data.results);
  } catch (error) {
    console.error('Failed to fetch quiz data:', error);
    res.status(500).send('Error fetching quiz data');
  }
});

router.post('/submit', function (req, res) {
  const answers = req.body.answers;
  const allAnswered = answers.every(
    answer => answer !== undefined && answer !== ''
  );

  if (!allAnswered) {
    res.status(400).send('All questions must be answered before submitting.');
  } else {
    res.render('results', { title: 'Quiz Results', answers: answers });
  }
});

router.post('/saveResult', async (req, res) => {
  try {
    const { numberOfQuestions, category, difficulty, questionType, score } =
      req.body;

    const categoryMap = {
      12: 'Music',
      13: 'Musicals & Theatres',
    };

    // Get username from session (user must be authenticated)
    const username = req.session.username;

    // Try to find existing record
    const existingResult = await QuizResult.findOne({
      name: username,
      category: categoryMap[category],
      difficulty,
    });

    if (existingResult) {
      // Update existing record
      existingResult.numberOfQuestions = numberOfQuestions;
      existingResult.questionType = questionType;
      existingResult.score = score;
      existingResult.date = new Date();
      await existingResult.save();
    } else {
      // Create new record
      const quizResult = new QuizResult({
        name: username,
        numberOfQuestions,
        category: categoryMap[category],
        difficulty,
        questionType,
        score,
      });
      await quizResult.save();
    }

    res.status(200).json({ message: 'Quiz result saved successfully' });
  } catch (error) {
    console.error('Error saving quiz result:', error);
    res.status(500).json({ error: 'Failed to save quiz result' });
  }
});

router.get('/', function (req, res) {
  // Get username from session (user must be authenticated)
  const username = req.session.username;
  res.render('quiz', {
    title: 'Quiz',
    username: username,
  });
});

module.exports = router;
