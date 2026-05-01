const express = require('express');
const User = require('../models/User');

const router = express.Router();

/**
 * POST /api/user
 * Body: { sessionId, name, state, age, isEligible, isRegistered, eligibilityStatus }
 * Creates or updates user data
 */
router.post('/', async (req, res) => {
  try {
    const { sessionId, name, state, age, isEligible, isRegistered, eligibilityStatus } = req.body;

    if (!sessionId) {
      return res.status(400).json({ error: 'sessionId is required.' });
    }

    const user = await User.findOneAndUpdate(
      { sessionId },
      {
        sessionId,
        name: name || '',
        state: state || 'Maharashtra',
        age: age || null,
        isEligible: isEligible || false,
        isRegistered: isRegistered || 'unknown',
        eligibilityStatus: eligibilityStatus || 'not-eligible',
      },
      { upsert: true, new: true, runValidators: true }
    );

    return res.json({ success: true, user });
  } catch (error) {
    console.error('User save error:', error.message);
    return res.status(500).json({ error: 'Failed to save user data.' });
  }
});

/**
 * GET /api/user/:sessionId
 * Retrieve user data by sessionId
 */
router.get('/:sessionId', async (req, res) => {
  try {
    const user = await User.findOne({ sessionId: req.params.sessionId });
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    return res.json({ user });
  } catch (error) {
    console.error('User fetch error:', error.message);
    return res.status(500).json({ error: 'Failed to fetch user data.' });
  }
});

module.exports = router;
