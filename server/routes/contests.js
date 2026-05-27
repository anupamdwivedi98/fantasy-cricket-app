const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const ctrl = require('../controllers/mainController');
router.get('/',    protect, ctrl.getContests);
router.get('/:id', protect, ctrl.getContest);
router.post('/',   protect, adminOnly, ctrl.createContest);
module.exports = router;
