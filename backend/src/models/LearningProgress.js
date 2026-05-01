const mongoose = require('mongoose');

const learningProgressSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true,
  },
  trackId: {
    type: String,
    required: true,
    enum: ['elections-basics', 'evm-vvpat', 'results-process'],
  },
  completedSteps: {
    type: [Number],
    default: [],
  },
  lastStep: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Compound index: one progress entry per session per track
learningProgressSchema.index({ sessionId: 1, trackId: 1 }, { unique: true });

module.exports = mongoose.model('LearningProgress', learningProgressSchema);
