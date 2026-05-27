const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/mainController');
router.get('/',         protect, ctrl.getNotifications);
router.put('/read-all', protect, ctrl.markAllRead);
module.exports = router;
