const mongoose = require('mongoose');

const prizeSlabSchema = new mongoose.Schema({
  rankFrom: Number,
  rankTo:   Number,
  prize:    Number,
}, { _id: false });

const contestSchema = new mongoose.Schema({
  match:          { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true },
  name:           { type: String, required: true },
  type:           { type: String, enum: ['mega','wta','dym','practice','h2h','custom'], default: 'mega' },
  entryFee:       { type: Number, default: 0 },
  prizePool:      { type: Number, required: true },
  totalSlots:     { type: Number, required: true },
  filledSlots:    { type: Number, default: 0 },
  winnerPercent:  { type: Number, default: 30 },
  maxTeamsPerUser:{ type: Number, default: 1 },
  prizeSlabs:     [prizeSlabSchema],
  topPrize:       Number,
  isCancelled:    { type: Boolean, default: false },
  isResultDeclared:{ type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Contest', contestSchema);
