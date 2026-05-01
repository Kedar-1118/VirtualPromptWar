require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

// Import routes
const chatRoutes = require('./routes/chat');
const factcheckRoutes = require('./routes/factcheck');
const settingsRoutes = require('./routes/settings');
const userRoutes = require('./routes/user');
const progressRoutes = require('./routes/progress');

const app = express();
const PORT = process.env.PORT || 5000;

// ===========================================
// Middleware
// ===========================================

// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// CORS
// LOCAL: Allow Vite dev server
// PRODUCTION: Update CORS_ORIGIN in .env to your Vercel URL
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

// JSON body parsing
app.use(express.json({ limit: '1mb' }));

// Rate limiting for AI routes (prevent abuse)
const aiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 20, // 20 requests per minute
  message: { error: 'Too many requests. Please wait a moment.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// General rate limiting
const generalLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/chat', aiLimiter);
app.use('/api/factcheck', aiLimiter);
app.use('/api', generalLimiter);

// ===========================================
// Routes
// ===========================================

app.use('/api/chat', chatRoutes);
app.use('/api/factcheck', factcheckRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/user', userRoutes);
app.use('/api/progress', progressRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Matdata API',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error.' });
});

// ===========================================
// Start Server
// ===========================================

const startServer = async () => {
  // Connect to MongoDB (non-blocking — server works without DB)
  await connectDB();

  app.listen(PORT, () => {
    console.log(`\n🗳️  Matdata API server running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}\n`);
  });
};

startServer();
