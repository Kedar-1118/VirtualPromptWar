const express = require('express');
const QuizResult = require('../models/QuizResult');
const LearningProgress = require('../models/LearningProgress');

const router = express.Router();

/**
 * POST /api/progress/quiz
 * Body: { sessionId, score, totalQuestions, breakdown, badge, answers }
 */
router.post('/quiz', async (req, res) => {
  try {
    const { sessionId, score, totalQuestions, breakdown, badge, answers } = req.body;

    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId is required.' });
    }

    const result = await QuizResult.create({
      sessionId,
      score: score || 0,
      totalQuestions: totalQuestions || 12,
      breakdown: breakdown || {},
      badge: badge || 'Civic Novice',
      answers: answers || [],
    });

    return res.json({ success: true, result });
  } catch (error) {
    console.error('Quiz result save error:', error.message);
    return res.status(500).json({ error: 'Failed to save quiz result.' });
  }
});

/**
 * POST /api/progress/learning
 * Body: { sessionId, trackId, completedSteps, lastStep }
 */
router.post('/learning', async (req, res) => {
  try {
    const { sessionId, trackId, completedSteps, lastStep } = req.body;

    if (!sessionId || !trackId) {
      return res.status(400).json({ error: 'sessionId and trackId are required.' });
    }

    const progress = await LearningProgress.findOneAndUpdate(
      { sessionId, trackId },
      {
        sessionId,
        trackId,
        completedSteps: completedSteps || [],
        lastStep: lastStep || 0,
      },
      { upsert: true, new: true, runValidators: true }
    );

    return res.json({ success: true, progress });
  } catch (error) {
    console.error('Learning progress save error:', error.message);
    return res.status(500).json({ error: 'Failed to save learning progress.' });
  }
});

/**
 * GET /api/progress/:sessionId
 * Get all progress data for a session
 */
router.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;

    const [quizResults, learningProgress] = await Promise.all([
      QuizResult.find({ sessionId }).sort({ createdAt: -1 }).limit(10),
      LearningProgress.find({ sessionId }),
    ]);

    return res.json({
      quizResults,
      learningProgress,
    });
  } catch (error) {
    console.error('Progress fetch error:', error.message);
    return res.json({ quizResults: [], learningProgress: [] });
  }
});

module.exports = router;
