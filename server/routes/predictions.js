const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/mainController');
router.post('/',  protect, ctrl.makePrediction);
router.get('/my', protect, ctrl.getMyPredictions);
module.exports = router;
