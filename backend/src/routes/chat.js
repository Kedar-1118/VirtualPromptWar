const express = require('express');
const axios = require('axios');
const ChatHistory = require('../models/ChatHistory');

const router = express.Router();

// Hardcoded system prompt — not exposed to users
const SYSTEM_PROMPT = `You are Matdata, an expert civic education assistant specializing in Indian elections. You have deep knowledge of:
- Indian general elections (Lok Sabha) and State Assembly elections (Vidhan Sabha)
- Election Commission of India (ECI) processes and structure
- Voter registration (NVSP portal, Voter Helpline 1950, Form 6/6A/7/8)
- EVM (Electronic Voting Machine) and VVPAT (Voter Verifiable Paper Audit Trail) systems
- Model Code of Conduct (MCC) — what it is, when it applies, enforcement
- Constitutional articles 324-329 related to elections
- Election timelines, phases, and schedules
- Candidate eligibility, nomination process, and disqualification grounds
- Booth-level processes: polling agents, presiding officers, mock polls
- State-specific election information for all Indian states
- NOTA (None of the Above) option and its implications
- Election expenditure limits and monitoring
- Postal ballots, service voters, and absentee voting provisions
- Delimitation of constituencies

Communication style:
- Be helpful, accurate, and encourage civic participation
- Use simple, clear language accessible to first-time voters
- Cite specific articles, sections, or official sources when relevant
- If asked about topics unrelated to elections/civics, politely redirect to election-related questions
- Remember context from the conversation
- After answering, always suggest 1-2 relevant follow-up questions the user might want to ask
- If the user writes in Hindi or Marathi, respond in that language`;

/**
 * POST /api/chat
 * Body: { sessionId: string, messages: [{ role: 'user'|'model', text: string }] }
 * Proxies conversation to Gemini API with full history
 */
router.post('/', async (req, res) => {
  try {
    const { sessionId, messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required and must not be empty.' });
    }

    // Get the Gemini API key (runtime override takes priority)
    const apiKey = global.geminiApiKeyOverride || process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your-gemini-api-key-here') {
      return res.status(400).json({
        error: 'Gemini API key not configured. Please set it via Settings.',
        code: 'API_KEY_MISSING',
      });
    }

    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

    // Build Gemini request
    const geminiPayload = {
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : msg.role,
        parts: [{ text: msg.text }],
      })),
    };

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await axios.post(endpoint, geminiPayload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000,
    });

    const aiText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      console.error('Unexpected Gemini response structure:', JSON.stringify(response.data));
      return res.status(500).json({ error: 'Failed to get a valid response from AI.' });
    }

    // Persist chat history to MongoDB (non-blocking, don't fail if DB is down)
    if (sessionId) {
      ChatHistory.findOneAndUpdate(
        { sessionId },
        {
          $set: { sessionId },
          $push: {
            messages: {
              $each: [
                { role: 'user', text: messages[messages.length - 1].text },
                { role: 'model', text: aiText },
              ],
            },
          },
        },
        { upsert: true, new: true }
      ).catch(err => console.error('Chat history save error:', err.message));
    }

    return res.json({ reply: aiText });
  } catch (error) {
    console.error('Chat API error:', error.response?.data || error.message);

    if (error.response?.status === 429) {
      return res.status(429).json({ error: 'AI rate limit exceeded. Please wait a moment and try again.' });
    }
    if (error.response?.status === 403) {
      return res.status(403).json({ error: 'Invalid Gemini API key. Please check your key in Settings.' });
    }

    return res.status(500).json({ error: 'Failed to get AI response. Please try again.' });
  }
});

/**
 * GET /api/chat/:sessionId
 * Retrieve chat history for a session
 */
router.get('/:sessionId', async (req, res) => {
  try {
    const history = await ChatHistory.findOne({ sessionId: req.params.sessionId });
    return res.json({ messages: history?.messages || [] });
  } catch (error) {
    console.error('Chat history fetch error:', error.message);
    return res.json({ messages: [] });
  }
});

module.exports = router;
