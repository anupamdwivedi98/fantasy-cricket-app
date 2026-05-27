// server/routes/auth.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');
const { protect } = require('../middleware/auth');
router.post('/register', ctrl.register);
router.post('/login',    ctrl.login);
router.get('/me',        protect, ctrl.getMe);
router.post('/verify-otp', protect, ctrl.verifyOTP);
router.post('/logout',   protect, ctrl.logout);
module.exports = router;
