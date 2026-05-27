const User = require('../models/User');
const { Transaction } = require('../models/Other');

// GET /api/wallet
exports.getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('wallet');
    const transactions = await Transaction.find({ user: req.user._id })
      .sort({ createdAt: -1 }).limit(30);
    res.json({ success: true, wallet: user.wallet, transactions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/wallet/deposit
exports.deposit = async (req, res) => {
  try {
    const { amount, method, paymentRef } = req.body;
    if (!amount || amount < 10)
      return res.status(400).json({ success: false, error: 'Minimum deposit ₹10' });

    // In production: verify payment with Razorpay/payment gateway
    const user = await User.findById(req.user._id);
    user.wallet.balance += Number(amount);

    // Bonus logic
    let bonus = 0;
    if (amount >= 5000) bonus = 1500;
    else if (amount >= 2000) bonus = 500;
    else if (amount >= 1000) bonus = 200;
    else if (amount >= 500)  bonus = 75;
    else if (amount >= 100)  bonus = 10;
    if (bonus) user.wallet.bonus += bonus;

    await user.save();

    const tx = await Transaction.create({
      user: req.user._id, type: 'deposit',
      amount: Number(amount), status: 'success',
      desc: `Added via ${method || 'UPI'}`,
      method, ref: paymentRef || 'TXN' + Date.now(),
      balance: user.wallet.balance,
    });

    if (bonus) {
      await Transaction.create({
        user: req.user._id, type: 'bonus',
        amount: bonus, status: 'success',
        desc: `Deposit bonus on ₹${amount}`,
      });
    }

    res.json({ success: true, wallet: user.wallet, transaction: tx, bonus });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/wallet/withdraw
exports.withdraw = async (req, res) => {
  try {
    const { amount, method, accountDetails } = req.body;
    if (!amount || amount < 100)
      return res.status(400).json({ success: false, error: 'Minimum withdrawal ₹100' });

    const user = await User.findById(req.user._id);
    const total = user.wallet.balance + user.wallet.winnings;
    if (amount > total)
      return res.status(400).json({ success: false, error: 'Insufficient balance' });

    // Deduct from winnings first, then balance
    let remaining = Number(amount);
    if (user.wallet.winnings >= remaining) {
      user.wallet.winnings -= remaining;
    } else {
      remaining -= user.wallet.winnings;
      user.wallet.winnings = 0;
      user.wallet.balance -= remaining;
    }
    await user.save();

    const tx = await Transaction.create({
      user: req.user._id, type: 'withdrawal',
      amount: Number(amount), status: 'pending',
      desc: `Withdraw to ${method || 'bank'}`,
      method, balance: user.wallet.balance + user.wallet.winnings,
    });

    res.json({ success: true, message: 'Withdrawal request submitted. Processed in 24-48 hrs.', transaction: tx });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/wallet/transactions
exports.getTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 20, type } = req.query;
    const filter = { user: req.user._id };
    if (type) filter.type = type;
    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Transaction.countDocuments(filter);
    res.json({ success: true, transactions, total, page: Number(page) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
