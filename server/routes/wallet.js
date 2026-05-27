const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const wCtrl = require('../controllers/walletController');
router.get('/',              protect, wCtrl.getWallet);
router.post('/deposit',      protect, wCtrl.deposit);
router.post('/withdraw',     protect, wCtrl.withdraw);
router.get('/transactions',  protect, wCtrl.getTransactions);
module.exports = router;
