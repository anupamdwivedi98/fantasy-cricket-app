const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:     { type: String, required: true, minlength: 6 },
  phone:        { type: String, required: true, trim: true },
  isAdmin:      { type: Boolean, default: false },
  isVerified:   { type: Boolean, default: false },
  isSuspended:  { type: Boolean, default: false },
  avatar:       { type: String, default: null },
  level:        { type: String, enum: ['Bronze','Silver','Gold','Platinum'], default: 'Bronze' },
  xp:           { type: Number, default: 0 },
  referralCode: { type: String, unique: true },
  referredBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  wallet: {
    balance:   { type: Number, default: 0 },
    bonus:     { type: Number, default: 500 },
    winnings:  { type: Number, default: 0 },
  },
  stats: {
    totalContests: { type: Number, default: 0 },
    totalWinnings: { type: Number, default: 0 },
    winRate:       { type: Number, default: 0 },
  },
  loginStreak:  { type: Number, default: 0 },
  lastLogin:    { type: Date },
  fcmToken:     { type: String },
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  if (!this.referralCode) {
    this.referralCode = 'CL' + Math.random().toString(36).substr(2,6).toUpperCase();
  }
  next();
});

userSchema.methods.matchPassword = async function(entered) {
  return bcrypt.compare(entered, this.password);
};

userSchema.methods.toPublicJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
