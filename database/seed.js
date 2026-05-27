// database/seed.js
// Run: node database/seed.js
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cricelite');

const User     = require('../server/models/User');
const Match    = require('../server/models/Match');
const Contest  = require('../server/models/Contest');
const { Transaction, Notification } = require('../server/models/Other');

async function seed() {
  console.log('🌱 Seeding database...');
  await Promise.all([User.deleteMany(), Match.deleteMany(), Contest.deleteMany(), Transaction.deleteMany(), Notification.deleteMany()]);

  // Users
  const adminPwd  = await bcrypt.hash('admin123', 12);
  const demoPwd   = await bcrypt.hash('demo123', 12);

  const admin = await User.create({
    name: 'Admin User', email: 'admin@cricelite.com', password: adminPwd,
    phone: '9999999999', isAdmin: true, isVerified: true,
    referralCode: 'ADMIN001',
  });

  const demo = await User.create({
    name: 'Rohan Mehta', email: 'rohan@demo.com', password: demoPwd,
    phone: '9876543210', isVerified: true, referralCode: 'ROHAN500', level: 'Gold', xp: 4200,
    wallet: { balance: 5000, bonus: 500, winnings: 2300 },
    stats: { totalContests: 87, totalWinnings: 18500 },
  });

  // More demo users
  const extraUsers = await User.insertMany([
    { name: 'Priya Kapoor', email: 'priya@demo.com', password: demoPwd, phone: '9111111111', isVerified: true, referralCode: 'PRIYA001', level: 'Platinum', xp: 9800, wallet: { balance: 24000, bonus: 200, winnings: 58000 }, stats: { totalContests: 142, totalWinnings: 82000 } },
    { name: 'Arjun Singh',  email: 'arjun@demo.com', password: demoPwd, phone: '9222222222', isVerified: true, referralCode: 'ARJUN001', level: 'Gold',     xp: 3200, wallet: { balance: 3200,  bonus: 100, winnings: 8800  }, stats: { totalContests: 55,  totalWinnings: 12000 } },
    { name: 'Neha Sharma',  email: 'neha@demo.com',  password: demoPwd, phone: '9333333333', isVerified: true, referralCode: 'NEHA0001', level: 'Silver',   xp: 1400, wallet: { balance: 800,   bonus: 50,  winnings: 3700  }, stats: { totalContests: 21,  totalWinnings: 4500  } },
  ]);

  // Matches
  const now = Date.now();
  const matches = await Match.insertMany([
    {
      league: 'IPL', venue: 'Wankhede Stadium, Mumbai', startTime: new Date(now - 3600000), status: 'live',
      team1: { name: 'Mumbai Indians',      short: 'MI',  color: '#004BA0', emoji: '🔵', score: { runs: 185, wickets: 4, overs: '20'   } },
      team2: { name: 'Chennai Super Kings', short: 'CSK', color: '#F9CD05', emoji: '🟡', score: { runs: 142, wickets: 3, overs: '15.2' } },
      winProbability: { team1: 58, team2: 42 }, prizes: '₹50 Lakhs', slots: 5000, filled: 4120,
      bat: 'Suryakumar Yadav', batScore: '76(42)', bowl: 'MS Dhoni', bowlScore: '0/18(3)',
    },
    {
      league: 'IPL', venue: 'Eden Gardens, Kolkata', startTime: new Date(now + 18000000), status: 'upcoming',
      team1: { name: 'Royal Challengers Bengaluru', short: 'RCB', color: '#D1142C', emoji: '🔴' },
      team2: { name: 'Kolkata Knight Riders',       short: 'KKR', color: '#3A225D', emoji: '🟣' },
      winProbability: { team1: 45, team2: 55 }, prizes: '₹25 Lakhs', slots: 3000, filled: 1840,
    },
    {
      league: 'T20I', venue: 'MCG, Melbourne', startTime: new Date(now + 86400000), status: 'upcoming',
      team1: { name: 'India',     short: 'IND', color: '#1B4D9E', emoji: '🇮🇳' },
      team2: { name: 'Australia', short: 'AUS', color: '#FFCB05', emoji: '🇦🇺' },
      winProbability: { team1: 52, team2: 48 }, prizes: '₹1 Crore', slots: 10000, filled: 7650,
    },
    {
      league: 'ODI', venue: "Lord's, London", startTime: new Date(now - 86400000), status: 'completed',
      team1: { name: 'India',   short: 'IND', color: '#1B4D9E', emoji: '🇮🇳', score: { runs: 312, wickets: 6, overs: '50' } },
      team2: { name: 'England', short: 'ENG', color: '#CF111A', emoji: '🇬🇧', score: { runs: 298, wickets: 8, overs: '50' } },
      winner: 'team1', prizes: '₹75 Lakhs', slots: 8000, filled: 8000,
    },
    {
      league: 'Test', venue: 'Newlands, Cape Town', startTime: new Date(now - 86400000 * 2), status: 'live',
      team1: { name: 'India',        short: 'IND', color: '#1B4D9E', emoji: '🇮🇳', score: { runs: 342, wickets: 7, overs: '92.3' } },
      team2: { name: 'South Africa', short: 'SA',  color: '#007A4D', emoji: '🇿🇦', score: { runs: 180, wickets: 4, overs: '58.1' } },
      winProbability: { team1: 61, team2: 39 }, prizes: '₹30 Lakhs', slots: 4000, filled: 2210,
    },
    {
      league: 'PSL', venue: 'Lahore', startTime: new Date(now + 10800000), status: 'upcoming',
      team1: { name: 'Lahore Qalandars', short: 'LQ', color: '#D30000', emoji: '🔴' },
      team2: { name: 'Karachi Kings',    short: 'KK', color: '#00539B', emoji: '🔵' },
      winProbability: { team1: 50, team2: 50 }, prizes: '₹10 Lakhs', slots: 2000, filled: 890,
    },
  ]);

  // Contests for first match (IPL live)
  const m1 = matches[0];
  await Contest.insertMany([
    { match: m1._id, name: 'Mega Contest',       type: 'mega',     entryFee: 49,  prizePool: 5000000,  totalSlots: 2000, filledSlots: 1842, winnerPercent: 30, maxTeamsPerUser: 10, topPrize: 1000000 },
    { match: m1._id, name: 'Winners Take All',   type: 'wta',      entryFee: 99,  prizePool: 1000000,  totalSlots: 100,  filledSlots: 87,   winnerPercent: 10, maxTeamsPerUser: 1,  topPrize: 800000  },
    { match: m1._id, name: 'Double Your Money',  type: 'dym',      entryFee: 29,  prizePool: 200000,   totalSlots: 4000, filledSlots: 3120, winnerPercent: 50, maxTeamsPerUser: 5,  topPrize: 25000   },
    { match: m1._id, name: 'Beginner Contest',   type: 'practice', entryFee: 0,   prizePool: 50000,    totalSlots: 10000,filledSlots: 4200, winnerPercent: 40, maxTeamsPerUser: 1,  topPrize: 10000   },
    { match: m1._id, name: 'Head to Head',       type: 'h2h',      entryFee: 499, prizePool: 900,      totalSlots: 2,    filledSlots: 1,    winnerPercent: 50, maxTeamsPerUser: 1,  topPrize: 900     },
  ]);

  // Sample transactions for demo user
  await Transaction.insertMany([
    { user: demo._id, type: 'bonus',        amount: 500,   status: 'success', desc: 'Welcome bonus' },
    { user: demo._id, type: 'deposit',      amount: 1000,  status: 'success', desc: 'Added via UPI' },
    { user: demo._id, type: 'contest_win',  amount: 2500,  status: 'success', desc: 'Won MI vs CSK' },
    { user: demo._id, type: 'contest_join', amount: 99,    status: 'success', desc: 'Joined Mega Contest' },
    { user: demo._id, type: 'withdrawal',   amount: 5000,  status: 'pending', desc: 'Withdraw to bank' },
  ]);

  // Sample notifications
  await Notification.insertMany([
    { user: demo._id, type: 'win',    title: '🎉 You Won!',         body: 'You won ₹2,500 in MI vs CSK contest!', isRead: false },
    { user: demo._id, type: 'match',  title: '🏏 Match Starting',   body: 'RCB vs KKR starts in 30 minutes!',     isRead: false },
    { user: demo._id, type: 'promo',  title: '💰 Weekend Bonus',    body: 'Get 2x bonus on deposits this weekend.', isRead: false },
    { user: demo._id, type: 'result', title: '📊 Contest Result',   body: 'IND vs AUS — You finished #47 of 5,000', isRead: true  },
  ]);

  console.log('✅ Seed complete!');
  console.log('   Admin:  admin@cricelite.com / admin123');
  console.log('   Demo:   rohan@demo.com / demo123');
  console.log(`   Matches seeded: ${matches.length}`);
  mongoose.disconnect();
}

seed().catch(err => { console.error(err); mongoose.disconnect(); });
