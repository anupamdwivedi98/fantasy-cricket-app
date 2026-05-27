const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/mainController');
router.get('/profile',         protect, ctrl.getProfile);
router.put('/profile',         protect, ctrl.updateProfile);
router.put('/change-password', protect, ctrl.changePassword);
module.exports = router;
