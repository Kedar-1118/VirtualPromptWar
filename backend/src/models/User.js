const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  name: {
    type: String,
    default: '',
  },
  state: {
    type: String,
    required: true,
    default: 'Maharashtra',
  },
  age: {
    type: Number,
    default: null,
  },
  isEligible: {
    type: Boolean,
    default: false,
  },
  isRegistered: {
    type: String,
    enum: ['yes', 'no', 'unknown'],
    default: 'unknown',
  },
  eligibilityStatus: {
    type: String,
    enum: ['eligible-registered', 'eligible-not-registered', 'not-eligible'],
    default: 'not-eligible',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
