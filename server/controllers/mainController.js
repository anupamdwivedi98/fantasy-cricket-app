// ── MATCH CONTROLLER ─────────────────────────────────────────
const Match = require('../models/Match');
const Contest = require('../models/Contest');
const { FantasyTeam, Transaction, Prediction } = require('../models/Other');
const User = require('../models/User');

// GET /api/matches
exports.getMatches = async (req, res) => {
  try {
    const { status, league } = req.query;
    const filter = { isActive: true };
    if (status) filter.status = status;
    if (league) filter.league = league;
    const matches = await Match.find(filter).sort({ startTime: 1 });
    res.json({ success: true, matches });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/matches/:id
exports.getMatch = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ success: false, error: 'Match not found' });
    res.json({ success: true, match });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/matches (admin)
exports.createMatch = async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json({ success: true, match });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// PUT /api/matches/:id (admin)
exports.updateMatch = async (req, res) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, match });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// DELETE /api/matches/:id (admin)
exports.deleteMatch = async (req, res) => {
  try {
    await Match.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Match removed' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── CONTEST CONTROLLER ────────────────────────────────────────
exports.getContests = async (req, res) => {
  try {
    const { matchId } = req.query;
    const filter = { isCancelled: false };
    if (matchId) filter.match = matchId;
    const contests = await Contest.find(filter).populate('match', 'team1 team2 status startTime league');
    res.json({ success: true, contests });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getContest = async (req, res) => {
  try {
    const contest = await Contest.findById(req.params.id).populate('match');
    if (!contest) return res.status(404).json({ success: false, error: 'Contest not found' });
    res.json({ success: true, contest });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.createContest = async (req, res) => {
  try {
    const contest = await Contest.create(req.body);
    res.status(201).json({ success: true, contest });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── TEAM CONTROLLER ───────────────────────────────────────────
exports.createTeam = async (req, res) => {
  try {
    const { matchId, contestId, players, teamName } = req.body;
    if (!players || players.length !== 11)
      return res.status(400).json({ success: false, error: 'Select exactly 11 players' });

    const captains = players.filter(p => p.isCaptain || p.isViceCaptain);
    if (captains.length < 2)
      return res.status(400).json({ success: false, error: 'Select captain and vice captain' });

    const contest = await Contest.findById(contestId);
    if (!contest) return res.status(404).json({ success: false, error: 'Contest not found' });

    const user = await User.findById(req.user._id);
    const totalBalance = user.wallet.balance + user.wallet.bonus;

    if (contest.entryFee > 0 && totalBalance < contest.entryFee)
      return res.status(400).json({ success: false, error: 'Insufficient balance' });

    // Deduct entry fee
    if (contest.entryFee > 0) {
      if (user.wallet.bonus >= contest.entryFee) user.wallet.bonus -= contest.entryFee;
      else { const rem = contest.entryFee - user.wallet.bonus; user.wallet.bonus = 0; user.wallet.balance -= rem; }
    }

    user.stats.totalContests += 1;
    await user.save();

    contest.filledSlots = Math.min(contest.filledSlots + 1, contest.totalSlots);
    await contest.save();

    const team = await FantasyTeam.create({
      user: req.user._id, match: matchId, contest: contestId,
      name: teamName || 'My Team', players,
    });

    await Transaction.create({
      user: req.user._id, type: 'contest_join',
      amount: contest.entryFee, status: 'success',
      desc: `Joined: ${contest.name}`, balance: user.wallet.balance,
    });

    res.status(201).json({ success: true, team, wallet: user.wallet });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getMyTeams = async (req, res) => {
  try {
    const { matchId, contestId } = req.query;
    const filter = { user: req.user._id };
    if (matchId) filter.match = matchId;
    if (contestId) filter.contest = contestId;
    const teams = await FantasyTeam.find(filter)
      .populate('match', 'team1 team2 status league')
      .populate('contest', 'name entryFee prizePool')
      .sort({ createdAt: -1 });
    res.json({ success: true, teams });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── PREDICTION CONTROLLER ─────────────────────────────────────
exports.makePrediction = async (req, res) => {
  try {
    const { matchId, team, amount, multiplier } = req.body;
    if (!matchId || !team || !amount || !multiplier)
      return res.status(400).json({ success: false, error: 'All fields required' });
    if (amount < 10)
      return res.status(400).json({ success: false, error: 'Minimum prediction ₹10' });

    const user = await User.findById(req.user._id);
    const total = user.wallet.balance + user.wallet.bonus;
    if (amount > total)
      return res.status(400).json({ success: false, error: 'Insufficient balance' });

    let rem = Number(amount);
    if (user.wallet.bonus >= rem) user.wallet.bonus -= rem;
    else { rem -= user.wallet.bonus; user.wallet.bonus = 0; user.wallet.balance -= rem; }
    await user.save();

    const prediction = await Prediction.create({
      user: req.user._id, match: matchId, team,
      multiplier: Number(multiplier), amount: Number(amount),
    });

    await Transaction.create({
      user: req.user._id, type: 'prediction',
      amount: Number(amount), status: 'success',
      desc: `Predicted ${team} to win`, balance: user.wallet.balance,
    });

    res.status(201).json({
      success: true, prediction,
      potentialPayout: Math.round(amount * multiplier),
      wallet: user.wallet,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getMyPredictions = async (req, res) => {
  try {
    const predictions = await Prediction.find({ user: req.user._id })
      .populate('match', 'team1 team2 status league')
      .sort({ createdAt: -1 });
    res.json({ success: true, predictions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── LEADERBOARD ───────────────────────────────────────────────
exports.getLeaderboard = async (req, res) => {
  try {
    const { contestId, matchId } = req.query;
    let filter = {};
    if (contestId) filter.contest = contestId;
    if (matchId) filter.match = matchId;
    const teams = await FantasyTeam.find(filter)
      .populate('user', 'name avatar')
      .sort({ totalPoints: -1 })
      .limit(100);
    const lb = teams.map((t, i) => ({
      rank: i + 1, user: t.user, teamName: t.name,
      points: t.totalPoints, prize: t.prize,
    }));
    res.json({ success: true, leaderboard: lb });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── USERS CONTROLLER ─────────────────────────────────────────
exports.getProfile = async (req, res) => {
  res.json({ success: true, user: req.user.toPublicJSON() });
};

exports.updateProfile = async (req, res) => {
  try {
    const allowed = ['name', 'avatar', 'fcmToken'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    if (!(await user.matchPassword(currentPassword)))
      return res.status(400).json({ success: false, error: 'Incorrect current password' });
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password changed' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── NOTIFICATIONS ─────────────────────────────────────────────
const { Notification } = require('../models/Other');

exports.getNotifications = async (req, res) => {
  try {
    const notifs = await Notification.find({ user: req.user._id })
      .sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, notifications: notifs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.markAllRead = async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── ADMIN CONTROLLER ─────────────────────────────────────────
exports.adminStats = async (req, res) => {
  try {
    const [totalUsers, activeUsers, totalMatches, totalContests, pendingWithdrawals, revenueData] = await Promise.all([
      User.countDocuments({ isAdmin: false }),
      User.countDocuments({ lastLogin: { $gte: new Date(Date.now() - 86400000) } }),
      Match.countDocuments({ isActive: true }),
      Contest.countDocuments({ isCancelled: false }),
      Transaction.countDocuments({ type: 'withdrawal', status: 'pending' }),
      Transaction.aggregate([{ $match: { type: 'deposit', status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }])
    ]);
    res.json({
      success: true,
      stats: {
        totalUsers, activeUsers, totalMatches, totalContests,
        pendingWithdrawals,
        totalRevenue: revenueData[0]?.total || 0,
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.adminGetUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const filter = { isAdmin: false };
    if (search) filter.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
    const users = await User.find(filter).select('-password')
      .sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await User.countDocuments(filter);
    res.json({ success: true, users, total });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.adminSuspendUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isSuspended: !req.body.isSuspended }, { new: true });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.adminApproveWithdrawal = async (req, res) => {
  try {
    const tx = await Transaction.findByIdAndUpdate(req.params.id,
      { status: 'success', approvedBy: req.user._id, approvedAt: new Date() },
      { new: true }
    );
    res.json({ success: true, transaction: tx });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.adminRejectWithdrawal = async (req, res) => {
  try {
    const tx = await Transaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ success: false, error: 'Transaction not found' });
    tx.status = 'rejected';
    await tx.save();
    // Refund
    const user = await User.findById(tx.user);
    if (user) { user.wallet.balance += tx.amount; await user.save(); }
    res.json({ success: true, transaction: tx });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.adminGetTransactions = async (req, res) => {
  try {
    const { type, status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;
    const txs = await Transaction.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit).limit(Number(limit));
    const total = await Transaction.countDocuments(filter);
    res.json({ success: true, transactions: txs, total });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.adminDeclareResults = async (req, res) => {
  try {
    const { contestId, results } = req.body;
    // results: [{ teamId, rank, prize }]
    for (const r of results) {
      const team = await FantasyTeam.findByIdAndUpdate(r.teamId, { rank: r.rank, prize: r.prize, totalPoints: r.points }, { new: true });
      if (team && r.prize > 0) {
        const user = await User.findById(team.user);
        if (user) { user.wallet.winnings += r.prize; user.stats.totalWinnings += r.prize; await user.save(); }
        await Transaction.create({ user: team.user, type: 'contest_win', amount: r.prize, status: 'success', desc: `Won prize in contest` });
        await Notification.create({ user: team.user, type: 'win', title: '🎉 You Won!', body: `You won ₹${r.prize.toLocaleString()} in a contest!` });
      }
    }
    await Contest.findByIdAndUpdate(contestId, { isResultDeclared: true });
    res.json({ success: true, message: 'Results declared' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
