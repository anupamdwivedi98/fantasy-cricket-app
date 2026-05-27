const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { Transaction } = require('../models/Other');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'cricelite_secret_key_2025', {
    expiresIn: process.env.JWT_EXPIRES || '30d',
  });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, referralCode } = req.body;
    if (!name || !email || !password || !phone)
      return res.status(400).json({ success: false, error: 'All fields required' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success: false, error: 'Email already registered' });

    let referredBy = null;
    if (referralCode) {
      const referrer = await User.findOne({ referralCode });
      if (referrer) {
        referredBy = referrer._id;
        // Credit referrer bonus
        referrer.wallet.bonus += 100;
        await referrer.save();
      }
    }

    const user = await User.create({ name, email, password, phone, referredBy });

    // Welcome bonus transaction
    await Transaction.create({
      user: user._id, type: 'bonus', amount: 500,
      desc: 'Welcome bonus', status: 'success',
    });

    const token = signToken(user._id);
    res.status(201).json({ success: true, token, user: user.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, error: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ success: false, error: 'Invalid credentials' });

    if (user.isSuspended)
      return res.status(403).json({ success: false, error: 'Account suspended. Contact support.' });

    // Update login streak
    user.lastLogin = new Date();
    user.loginStreak = (user.loginStreak || 0) + 1;
    await user.save();

    const token = signToken(user._id);
    res.json({ success: true, token, user: user.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  res.json({ success: true, user: req.user.toPublicJSON() });
};

// POST /api/auth/verify-otp
exports.verifyOTP = async (req, res) => {
  // Mock: any 4-digit OTP passes
  const { otp } = req.body;
  if (!otp || otp.length < 4)
    return res.status(400).json({ success: false, error: 'Invalid OTP' });
  if (req.user) {
    req.user.isVerified = true;
    await req.user.save();
  }
  res.json({ success: true, message: 'Phone verified' });
};

// POST /api/auth/logout  (client just discards token)
exports.logout = async (req, res) => {
  res.json({ success: true, message: 'Logged out' });
};
