const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name:  String,
  short: String,
  color: String,
  emoji: String,
  score: { runs: Number, wickets: Number, overs: String },
}, { _id: false });

const matchSchema = new mongoose.Schema({
  league:   { type: String, required: true },
  team1:    teamSchema,
  team2:    teamSchema,
  venue:    String,
  startTime:{ type: Date, required: true },
  status:   { type: String, enum: ['upcoming','live','completed','cancelled'], default: 'upcoming' },
  winner:   { type: String, enum: ['team1','team2','draw',null], default: null },
  toss:     { winner: String, decision: String },
  winProbability: { team1: { type: Number, default: 50 }, team2: { type: Number, default: 50 } },
  bat:      String,
  batScore: String,
  bowl:     String,
  bowlScore:String,
  prizes:   String,
  slots:    { type: Number, default: 5000 },
  filled:   { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
