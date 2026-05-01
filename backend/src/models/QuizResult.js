const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true,
  },
  score: {
    type: Number,
    required: true,
  },
  totalQuestions: {
    type: Number,
    required: true,
  },
  breakdown: {
    basic: { correct: Number, total: Number },
    intermediate: { correct: Number, total: Number },
    advanced: { correct: Number, total: Number },
  },
  badge: {
    type: String,
    enum: ['Civic Novice', 'Active Citizen', 'Democracy Champion'],
  },
  answers: [{
    questionId: Number,
    selectedOption: Number,
    isCorrect: Boolean,
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('QuizResult', quizResultSchema);
