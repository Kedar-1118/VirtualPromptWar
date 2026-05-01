const express = require('express');
const axios = require('axios');

const router = express.Router();

const FACTCHECK_PROMPT = (claim) => `You are a fact-checker for Indian election claims. Analyze this claim carefully:

"${claim}"

You must respond in this EXACT JSON format (no markdown, no code fences, just raw JSON):
{
  "verdict": "TRUE" or "FALSE" or "PARTIALLY TRUE" or "MISLEADING",
  "confidence": "HIGH" or "MEDIUM" or "LOW",
  "explanation": "2-3 sentence explanation with specific facts",
  "official_source": "Name of the official source or authority that clarifies this (e.g., ECI, Constitution of India, Supreme Court)",
  "nuance": "Any important nuance, context, or caveats the reader should know"
}

Base your analysis on:
- Election Commission of India official guidelines
- Constitution of India (Articles 324-329)
- Supreme Court judgments on election matters
- Representation of the People Act, 1950 and 1951
- Official ECI press releases and circulars
- Verified news from credible sources

Be precise. Do not speculate. If the claim is complex, acknowledge the nuance.`;

/**
 * POST /api/factcheck
 * Body: { claim: string }
 * Returns structured verdict from Gemini
 */
router.post('/', async (req, res) => {
  try {
    const { claim } = req.body;

    if (!claim || claim.trim().length < 5) {
      return res.status(400).json({ error: 'Please provide a valid claim to fact-check (at least 5 characters).' });
    }

    const apiKey = global.geminiApiKeyOverride || process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your-gemini-api-key-here') {
      return res.status(400).json({
        error: 'Gemini API key not configured. Please set it via Settings.',
        code: 'API_KEY_MISSING',
      });
    }

    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

    const geminiPayload = {
      contents: [{
        role: 'user',
        parts: [{ text: FACTCHECK_PROMPT(claim.trim()) }],
      }],
    };

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await axios.post(endpoint, geminiPayload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000,
    });

    const aiText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      return res.status(500).json({ error: 'Failed to get a valid response from AI.' });
    }

    // Parse JSON from response (handle potential markdown code fences)
    let parsed;
    try {
      const cleanText = aiText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsed = JSON.parse(cleanText);
    } catch (parseError) {
      console.error('Failed to parse fact-check JSON:', aiText);
      return res.status(500).json({
        error: 'AI returned an invalid response format.',
        raw: aiText,
      });
    }

    // Validate required fields
    const requiredFields = ['verdict', 'confidence', 'explanation', 'official_source', 'nuance'];
    for (const field of requiredFields) {
      if (!parsed[field]) {
        parsed[field] = 'Not available';
      }
    }

    return res.json({
      claim: claim.trim(),
      ...parsed,
    });
  } catch (error) {
    console.error('Factcheck API error:', error.response?.data || error.message);

    if (error.response?.status === 429) {
      return res.status(429).json({ error: 'AI rate limit exceeded. Please wait and try again.' });
    }
    if (error.response?.status === 403) {
      return res.status(403).json({ error: 'Invalid Gemini API key.' });
    }

    return res.status(500).json({ error: 'Fact-check failed. Please try again.' });
  }
});

module.exports = router;
