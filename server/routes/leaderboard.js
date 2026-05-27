const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/mainController');
router.get('/', protect, ctrl.getLeaderboard);
module.exports = router;
