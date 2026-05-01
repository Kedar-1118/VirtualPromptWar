const express = require('express');

const router = express.Router();

/**
 * POST /api/settings/apikey
 * Body: { apiKey: string }
 * Stores the Gemini API key in server memory (runtime override)
 */
router.post('/apikey', (req, res) => {
  try {
    const { apiKey } = req.body;

    if (!apiKey || apiKey.trim().length < 10) {
      return res.status(400).json({ error: 'Please provide a valid API key.' });
    }

    // Store as global runtime override (persists until server restart)
    global.geminiApiKeyOverride = apiKey.trim();

    console.log('✅ Gemini API key updated via settings');
    return res.json({ success: true, message: 'API key updated successfully.' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update API key.' });
  }
});

/**
 * GET /api/settings/status
 * Check if Gemini API key is configured
 */
router.get('/status', (req, res) => {
  const envKey = process.env.GEMINI_API_KEY;
  const overrideKey = global.geminiApiKeyOverride;

  const hasKey = (overrideKey && overrideKey !== 'your-gemini-api-key-here') ||
                 (envKey && envKey !== 'your-gemini-api-key-here');

  return res.json({
    apiKeyConfigured: hasKey,
    source: overrideKey ? 'settings' : (hasKey ? 'env' : 'none'),
    appVersion: '1.0.0',
  });
});

module.exports = router;
