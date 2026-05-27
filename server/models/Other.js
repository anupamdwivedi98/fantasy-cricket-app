// ── FANTASY TEAM ─────────────────────────────────────────────
const mongoose = require('mongoose');

const playerSelectionSchema = new mongoose.Schema({
  playerId:  String,
  name:      String,
  team:      String,
  role:      String,
  credits:   Number,
  isCaptain: { type: Boolean, default: false },
  isViceCaptain: { type: Boolean, default: false },
  points:    { type: Number, default: 0 },
}, { _id: false });

const fantasyTeamSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  match:    { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true },
  contest:  { type: mongoose.Schema.Types.ObjectId, ref: 'Contest', required: true },
  name:     { type: String, default: 'My Team' },
  players:  [playerSelectionSchema],
  totalPoints: { type: Number, default: 0 },
  rank:     { type: Number, default: null },
  prize:    { type: Number, default: 0 },
}, { timestamps: true });

const FantasyTeam = mongoose.model('FantasyTeam', fantasyTeamSchema);

// ── TRANSACTION ───────────────────────────────────────────────
const transactionSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:     { type: String, enum: ['deposit','withdrawal','contest_join','contest_win','bonus','prediction','refund'], required: true },
  amount:   { type: Number, required: true },
  balance:  { type: Number },
  desc:     String,
  status:   { type: String, enum: ['pending','success','failed','rejected'], default: 'pending' },
  method:   String,
  ref:      String,
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: Date,
}, { timestamps: true });

const Transaction = mongoose.model('Transaction', transactionSchema);

// ── PREDICTION ────────────────────────────────────────────────
const predictionSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  match:      { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true },
  team:       { type: String, required: true },
  multiplier: { type: Number, required: true },
  amount:     { type: Number, required: true },
  payout:     { type: Number, default: 0 },
  status:     { type: String, enum: ['pending','won','lost'], default: 'pending' },
}, { timestamps: true });

const Prediction = mongoose.model('Prediction', predictionSchema);

// ── NOTIFICATION ──────────────────────────────────────────────
const notificationSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:    { type: String, enum: ['win','match','promo','result','referral','system'], default: 'system' },
  title:   String,
  body:    String,
  isRead:  { type: Boolean, default: false },
  data:    mongoose.Schema.Types.Mixed,
}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = { FantasyTeam, Transaction, Prediction, Notification };
