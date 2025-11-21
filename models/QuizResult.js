const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  numberOfQuestions: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    required: true,
  },
  questionType: {
    type: String,
    required: true,
  },
  score: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false,
  },
});

// Add compound unique index
quizResultSchema.index(
  { name: 1, category: 1, difficulty: 1 },
  { unique: true }
);

module.exports = mongoose.model('QuizResult', quizResultSchema);
