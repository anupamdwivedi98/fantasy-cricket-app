// ============================================================
// CriceLite Premium - App State & Mock Data
// ============================================================

const APP_VERSION = '1.0.0';
const STORAGE_KEY = 'cricelite_state';

// ── AUTH STATE ──────────────────────────────────────────────
let appState = {
  currentUser: null,
  wallet: { balance: 5000, bonus: 500, winnings: 2300 },
  notifications: 3,
  currentScreen: 'splash',
  cart: [],
  selectedPlayers: [],
  captain: null,
  viceCaptain: null,
  activeMatch: null,
  activeContest: null
};

// ── MOCK DATA ────────────────────────────────────────────────

const USERS_DB = [
  { id: 'u1', name: 'Rohan Mehta', email: 'rohan@demo.com', password: 'demo123', phone: '9876543210', avatar: null, joinDate: '2024-01-15', level: 'Gold', xp: 4200, referralCode: 'ROHAN500', totalWinnings: 18500, totalContests: 87 },
  { id: 'admin', name: 'Admin User', email: 'admin@cricelite.com', password: 'admin123', phone: '9999999999', isAdmin: true }
];

const MATCHES = [
  {
    id: 'm1', league: 'IPL', team1: { name: 'Mumbai Indians', short: 'MI', color: '#004BA0', emoji: '🔵' },
    team2: { name: 'Chennai Super Kings', short: 'CSK', color: '#F9CD05', emoji: '🟡' },
    status: 'live', score1: '185/4', score2: '142/3', overs1: '20', overs2: '15.2',
    time: 'Live', venue: 'Wankhede Stadium, Mumbai',
    bat: 'Suryakumar Yadav', batScore: '76(42)', bowl: 'MS Dhoni', bowlScore: '0/18(3)',
    winProbability: { team1: 58, team2: 42 },
    prizes: '₹50 Lakhs', slots: 5000, filled: 4120, startTime: Date.now() - 3600000
  },
  {
    id: 'm2', league: 'IPL', team1: { name: 'Royal Challengers', short: 'RCB', color: '#D1142C', emoji: '🔴' },
    team2: { name: 'Kolkata Knight Riders', short: 'KKR', color: '#3A225D', emoji: '🟣' },
    status: 'upcoming', score1: null, score2: null, overs1: null, overs2: null,
    time: '7:30 PM Today', venue: 'Eden Gardens, Kolkata',
    winProbability: { team1: 45, team2: 55 },
    prizes: '₹25 Lakhs', slots: 3000, filled: 1840, startTime: Date.now() + 3600000 * 5
  },
  {
    id: 'm3', league: 'T20I', team1: { name: 'India', short: 'IND', color: '#1B4D9E', emoji: '🇮🇳' },
    team2: { name: 'Australia', short: 'AUS', color: '#FFCB05', emoji: '🇦🇺' },
    status: 'upcoming', score1: null, score2: null,
    time: '3:00 PM Tomorrow', venue: 'MCG, Melbourne',
    winProbability: { team1: 52, team2: 48 },
    prizes: '₹1 Crore', slots: 10000, filled: 7650, startTime: Date.now() + 86400000
  },
  {
    id: 'm4', league: 'ODI', team1: { name: 'India', short: 'IND', color: '#1B4D9E', emoji: '🇮🇳' },
    team2: { name: 'England', short: 'ENG', color: '#CF111A', emoji: '🇬🇧' },
    status: 'completed', score1: '312/6', score2: '298/8', overs1: '50', overs2: '50',
    time: 'Yesterday', venue: 'Lords, London', winner: 'IND',
    winProbability: { team1: 100, team2: 0 },
    prizes: '₹75 Lakhs', slots: 8000, filled: 8000, startTime: Date.now() - 86400000
  },
  {
    id: 'm5', league: 'PSL', team1: { name: 'Lahore Qalandars', short: 'LQ', color: '#D30000', emoji: '🔴' },
    team2: { name: 'Karachi Kings', short: 'KK', color: '#00539B', emoji: '🔵' },
    status: 'upcoming', score1: null, score2: null,
    time: '8:00 PM Today', venue: 'Lahore',
    winProbability: { team1: 50, team2: 50 },
    prizes: '₹10 Lakhs', slots: 2000, filled: 890, startTime: Date.now() + 3600000 * 3
  },
  {
    id: 'm6', league: 'BBL', team1: { name: 'Sydney Sixers', short: 'SYS', color: '#E4175B', emoji: '🔴' },
    team2: { name: 'Melbourne Stars', short: 'MLS', color: '#149145', emoji: '🟢' },
    status: 'upcoming', score1: null, score2: null,
    time: '9:00 AM Tomorrow', venue: 'SCG, Sydney',
    winProbability: { team1: 47, team2: 53 },
    prizes: '₹5 Lakhs', slots: 1500, filled: 342, startTime: Date.now() + 86400000 * 2
  },
  {
    id: 'm7', league: 'Test', team1: { name: 'India', short: 'IND', color: '#1B4D9E', emoji: '🇮🇳' },
    team2: { name: 'South Africa', short: 'SA', color: '#007A4D', emoji: '🇿🇦' },
    status: 'live', score1: '342/7', score2: '180/4', overs1: '92.3', overs2: '58.1',
    time: 'Day 3 Live', venue: 'Newlands, Cape Town',
    winProbability: { team1: 61, team2: 39 },
    prizes: '₹30 Lakhs', slots: 4000, filled: 2210, startTime: Date.now() - 86400000 * 2
  },
  {
    id: 'm8', league: 'The Hundred', team1: { name: 'Oval Invincibles', short: 'OI', color: '#8B0000', emoji: '🔴' },
    team2: { name: 'London Spirit', short: 'LS', color: '#003087', emoji: '🔵' },
    status: 'upcoming', score1: null, score2: null,
    time: '6:30 PM Friday', venue: "The Oval, London",
    winProbability: { team1: 49, team2: 51 },
    prizes: '₹8 Lakhs', slots: 1200, filled: 411, startTime: Date.now() + 86400000 * 3
  }
];

const CONTESTS = {
  m1: [
    { id: 'c1', name: 'Mega Contest', type: 'mega', entry: 49, prize: 5000000, totalSlots: 2000, filledSlots: 1842, topPrize: 1000000, winnerPercent: 30, multipleTeams: 10 },
    { id: 'c2', name: 'Winners Take All', type: 'wta', entry: 99, prize: 1000000, totalSlots: 100, filledSlots: 87, topPrize: 800000, winnerPercent: 10, multipleTeams: 1 },
    { id: 'c3', name: 'Double Your Money', type: 'dym', entry: 29, prize: 200000, totalSlots: 4000, filledSlots: 3120, topPrize: 25000, winnerPercent: 50, multipleTeams: 5 },
    { id: 'c4', name: 'Beginner Contest', type: 'practice', entry: 0, prize: 50000, totalSlots: 10000, filledSlots: 4200, topPrize: 10000, winnerPercent: 40, multipleTeams: 1, beginner: true },
    { id: 'c5', name: 'Head to Head', type: 'h2h', entry: 499, prize: 900, totalSlots: 2, filledSlots: 1, topPrize: 900, winnerPercent: 50, multipleTeams: 1 }
  ],
  m2: [
    { id: 'c6', name: 'Grand League', type: 'mega', entry: 99, prize: 10000000, totalSlots: 5000, filledSlots: 2100, topPrize: 2500000, winnerPercent: 25, multipleTeams: 10 },
    { id: 'c7', name: 'Small League', type: 'dym', entry: 19, prize: 50000, totalSlots: 2000, filledSlots: 890, topPrize: 8000, winnerPercent: 45, multipleTeams: 3 }
  ],
  m3: [
    { id: 'c8', name: 'India vs Australia Mega', type: 'mega', entry: 199, prize: 50000000, totalSlots: 15000, filledSlots: 8920, topPrize: 10000000, winnerPercent: 20, multipleTeams: 15 }
  ]
};

const PLAYERS = {
  m1: [
    { id: 'p1', name: 'Rohit Sharma', team: 'MI', role: 'BAT', credits: 10.5, points: 0, selected: 78 },
    { id: 'p2', name: 'Suryakumar Yadav', team: 'MI', role: 'BAT', credits: 9.5, points: 0, selected: 82 },
    { id: 'p3', name: 'Hardik Pandya', team: 'MI', role: 'ALL', credits: 9, points: 0, selected: 71 },
    { id: 'p4', name: 'Jasprit Bumrah', team: 'MI', role: 'BOWL', credits: 9.5, points: 0, selected: 85 },
    { id: 'p5', name: 'Kieron Pollard', team: 'MI', role: 'ALL', credits: 8.5, points: 0, selected: 54 },
    { id: 'p6', name: 'Ishan Kishan', team: 'MI', role: 'WK', credits: 8, points: 0, selected: 63 },
    { id: 'p7', name: 'MS Dhoni', team: 'CSK', role: 'WK', credits: 9, points: 0, selected: 88 },
    { id: 'p8', name: 'Ruturaj Gaikwad', team: 'CSK', role: 'BAT', credits: 9, points: 0, selected: 75 },
    { id: 'p9', name: 'Ravindra Jadeja', team: 'CSK', role: 'ALL', credits: 9.5, points: 0, selected: 79 },
    { id: 'p10', name: 'Deepak Chahar', team: 'CSK', role: 'BOWL', credits: 8, points: 0, selected: 62 },
    { id: 'p11', name: 'Ambati Rayudu', team: 'CSK', role: 'BAT', credits: 8, points: 0, selected: 48 },
    { id: 'p12', name: 'Moeen Ali', team: 'CSK', role: 'ALL', credits: 8.5, points: 0, selected: 56 },
    { id: 'p13', name: 'Tim David', team: 'MI', role: 'BAT', credits: 8, points: 0, selected: 44 },
    { id: 'p14', name: 'Tristan Stubbs', team: 'MI', role: 'BAT', credits: 7.5, points: 0, selected: 38 },
    { id: 'p15', name: 'Tushar Deshpande', team: 'CSK', role: 'BOWL', credits: 7, points: 0, selected: 31 },
    { id: 'p16', name: 'Devon Conway', team: 'CSK', role: 'BAT', credits: 8.5, points: 0, selected: 61 }
  ]
};

const PREDICTIONS = {
  m1: { team1: { name: 'MI', multiplier: 1.85, logoColor: '#004BA0' }, team2: { name: 'CSK', multiplier: 2.10, logoColor: '#F9CD05' } },
  m2: { team1: { name: 'RCB', multiplier: 2.15, logoColor: '#D1142C' }, team2: { name: 'KKR', multiplier: 1.75, logoColor: '#3A225D' } },
  m3: { team1: { name: 'IND', multiplier: 1.90, logoColor: '#1B4D9E' }, team2: { name: 'AUS', multiplier: 1.95, logoColor: '#FFCB05' } },
  m7: { team1: { name: 'IND', multiplier: 1.65, logoColor: '#1B4D9E' }, team2: { name: 'SA', multiplier: 2.40, logoColor: '#007A4D' } }
};

const LEADERBOARD = [
  { rank: 1, name: 'Priya Kapoor', avatar: null, team: 'Dream Warriors', points: 892, prize: '₹10,00,000', change: '+3' },
  { rank: 2, name: 'Arjun Singh', avatar: null, team: 'RocketXI', points: 878, prize: '₹5,00,000', change: '-1' },
  { rank: 3, name: 'Neha Sharma', avatar: null, team: 'StarPicks', points: 865, prize: '₹2,50,000', change: '+2' },
  { rank: 4, name: 'Vikram Patel', avatar: null, team: 'CricMasters', points: 851, prize: '₹1,00,000', change: '0' },
  { rank: 5, name: 'Riya Joshi', avatar: null, team: 'EliteXI', points: 843, prize: '₹75,000', change: '+1' },
  { rank: 6, name: 'Karan Mehta', avatar: null, team: 'PowerPlay', points: 836, prize: '₹50,000', change: '-2' },
  { rank: 7, name: 'Ananya Roy', avatar: null, team: 'CricWizards', points: 829, prize: '₹25,000', change: '+4' },
  { rank: 8, name: 'Rohit Kumar', avatar: null, team: 'TeamAlpha', points: 815, prize: '₹10,000', change: '0' },
  { rank: 9, name: 'Sneha Gupta', avatar: null, team: 'WinnerSquad', points: 808, prize: '₹5,000', change: '-1' },
  { rank: 10, name: 'Rohan Mehta', avatar: null, team: 'MyBestXI', points: 795, prize: '₹2,500', change: '+2', isUser: true }
];

const TRANSACTIONS = [
  { id: 't1', type: 'contest_win', desc: 'Won MI vs CSK Contest', amount: +2500, date: '2025-04-25', status: 'success' },
  { id: 't2', type: 'contest_join', desc: 'Joined RCB vs KKR Mega', amount: -99, date: '2025-04-24', status: 'success' },
  { id: 't3', type: 'deposit', desc: 'Added Money via UPI', amount: +1000, date: '2025-04-23', status: 'success' },
  { id: 't4', type: 'contest_win', desc: 'Won IND vs AUS Prediction', amount: +4750, date: '2025-04-22', status: 'success' },
  { id: 't5', type: 'contest_join', desc: 'Joined IPL Mega Contest', amount: -49, date: '2025-04-21', status: 'success' },
  { id: 't6', type: 'withdrawal', desc: 'Withdrew to Bank Account', amount: -5000, date: '2025-04-20', status: 'pending' },
  { id: 't7', type: 'bonus', desc: 'Welcome Bonus', amount: +500, date: '2025-04-19', status: 'success' },
  { id: 't8', type: 'contest_join', desc: 'Joined Head to Head', amount: -499, date: '2025-04-18', status: 'success' }
];

const NOTIFICATIONS_DATA = [
  { id: 'n1', type: 'win', title: '🎉 You Won!', body: 'Congratulations! You won ₹2,500 in MI vs CSK contest.', time: '2 min ago', read: false },
  { id: 'n2', type: 'match', title: '🏏 Match Starting Soon', body: 'RCB vs KKR starts in 30 minutes. Make your team now!', time: '28 min ago', read: false },
  { id: 'n3', type: 'promo', title: '💰 Double Bonus Weekend', body: 'Get 2x bonus on all deposits this weekend. Use code DOUBLE.', time: '2 hrs ago', read: false },
  { id: 'n4', type: 'result', title: '📊 Contest Result', body: 'IND vs AUS contest result: You finished #47 out of 5,000 teams.', time: '5 hrs ago', read: true },
  { id: 'n5', type: 'referral', title: '👥 Friend Joined!', body: 'Your friend Amit joined using your referral code. You earned ₹100!', time: '1 day ago', read: true }
];

const MY_CONTESTS_DATA = [
  { id: 'mc1', matchName: 'MI vs CSK', league: 'IPL', contestName: 'Mega Contest', teamName: 'MyDreamXI', entry: 49, rank: 47, totalTeams: 2000, points: 892, prize: 0, status: 'live', matchStatus: 'live' },
  { id: 'mc2', matchName: 'IND vs AUS', league: 'T20I', contestName: 'Grand League', teamName: 'AlphaXI', entry: 199, rank: 12, totalTeams: 15000, points: 1102, prize: 75000, status: 'won', matchStatus: 'completed' },
  { id: 'mc3', matchName: 'RCB vs KKR', league: 'IPL', contestName: 'Small League', teamName: 'PowerPick', entry: 19, rank: null, totalTeams: 2000, points: 0, prize: 0, status: 'upcoming', matchStatus: 'upcoming' }
];

const MY_PREDICTIONS_DATA = [
  { id: 'mp1', matchName: 'IND vs ENG', league: 'ODI', prediction: 'IND', multiplier: 1.85, amount: 500, payout: 925, status: 'won' },
  { id: 'mp2', matchName: 'MI vs DC', league: 'IPL', prediction: 'DC', multiplier: 2.1, amount: 200, payout: 0, status: 'lost' },
  { id: 'mp3', matchName: 'IND vs SA', league: 'Test', prediction: 'IND', multiplier: 1.65, amount: 1000, payout: 0, status: 'live' },
  { id: 'mp4', matchName: 'RCB vs KKR', league: 'IPL', prediction: 'KKR', multiplier: 1.75, amount: 300, payout: 0, status: 'upcoming' }
];

const REWARDS_DATA = [
  { id: 'r1', title: '7-Day Streak', desc: 'Log in 7 days in a row', progress: 5, total: 7, reward: '₹500 Bonus', icon: 'local_fire_department' },
  { id: 'r2', title: 'First Win', desc: 'Win your first contest', progress: 1, total: 1, reward: '₹200 Bonus', icon: 'emoji_events', completed: true },
  { id: 'r3', title: 'High Roller', desc: 'Join 10 paid contests', progress: 6, total: 10, reward: '₹1,000 Bonus', icon: 'monetization_on' },
  { id: 'r4', title: 'Team Builder', desc: 'Build 25 fantasy teams', progress: 8, total: 25, reward: 'VIP Badge', icon: 'group' }
];

// ── PERSISTENCE ──────────────────────────────────────────────
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: appState.currentUser, wallet: appState.wallet })); } catch(e){}
}
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.user) { appState.currentUser = saved.user; appState.wallet = saved.wallet || appState.wallet; }
  } catch(e){}
}

// ── AUTH ─────────────────────────────────────────────────────
function login(email, password) {
  const user = USERS_DB.find(u => u.email === email && u.password === password);
  if (user) { appState.currentUser = user; saveState(); return { success: true, user }; }
  return { success: false, error: 'Invalid email or password' };
}
function logout() { appState.currentUser = null; saveState(); navigateTo('login'); }
function register(data) {
  const exists = USERS_DB.find(u => u.email === data.email);
  if (exists) return { success: false, error: 'Email already registered' };
  const newUser = { id: 'u' + Date.now(), name: data.name, email: data.email, password: data.password, phone: data.phone, avatar: null, joinDate: new Date().toISOString().split('T')[0], level: 'Bronze', xp: 0, referralCode: 'CL' + Math.random().toString(36).substr(2,6).toUpperCase(), totalWinnings: 0, totalContests: 0 };
  USERS_DB.push(newUser);
  appState.currentUser = newUser;
  saveState();
  return { success: true, user: newUser };
}
function isLoggedIn() { return !!appState.currentUser; }

// ── WALLET ───────────────────────────────────────────────────
function addMoney(amount, method) {
  appState.wallet.balance += amount;
  TRANSACTIONS.unshift({ id: 't' + Date.now(), type: 'deposit', desc: 'Added via ' + method, amount: +amount, date: new Date().toISOString().split('T')[0], status: 'success' });
  saveState();
  return { success: true };
}
function withdrawMoney(amount, method) {
  const total = appState.wallet.balance + appState.wallet.winnings;
  if (amount > total) return { success: false, error: 'Insufficient balance' };
  if (appState.wallet.winnings >= amount) appState.wallet.winnings -= amount;
  else { const remaining = amount - appState.wallet.winnings; appState.wallet.winnings = 0; appState.wallet.balance -= remaining; }
  TRANSACTIONS.unshift({ id: 't' + Date.now(), type: 'withdrawal', desc: 'Withdraw to ' + method, amount: -amount, date: new Date().toISOString().split('T')[0], status: 'pending' });
  saveState();
  return { success: true };
}
function joinContest(contestId, matchId, teamName, entryFee) {
  const total = appState.wallet.balance + appState.wallet.bonus;
  if (entryFee > total) return { success: false, error: 'Insufficient balance' };
  if (appState.wallet.bonus >= entryFee) appState.wallet.bonus -= entryFee;
  else { const rem = entryFee - appState.wallet.bonus; appState.wallet.bonus = 0; appState.wallet.balance -= rem; }
  TRANSACTIONS.unshift({ id: 't' + Date.now(), type: 'contest_join', desc: 'Joined contest: ' + contestId, amount: -entryFee, date: new Date().toISOString().split('T')[0], status: 'success' });
  saveState();
  return { success: true };
}
function makePrediction(matchId, team, amount, multiplier) {
  const total = appState.wallet.balance + appState.wallet.bonus;
  if (amount > total) return { success: false, error: 'Insufficient balance' };
  if (appState.wallet.bonus >= amount) appState.wallet.bonus -= amount;
  else { const rem = amount - appState.wallet.bonus; appState.wallet.bonus = 0; appState.wallet.balance -= rem; }
  TRANSACTIONS.unshift({ id: 't' + Date.now(), type: 'prediction', desc: 'Predicted ' + team + ' to win', amount: -amount, date: new Date().toISOString().split('T')[0], status: 'pending' });
  saveState();
  return { success: true, potentialPayout: (amount * multiplier).toFixed(0) };
}

// ── NAVIGATION ───────────────────────────────────────────────
function navigateTo(screen, params = {}) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  const el = document.getElementById('screen-' + screen);
  if (el) {
    el.classList.remove('hidden');
    el.classList.add('fade-in-up');
    setTimeout(() => el.classList.remove('fade-in-up'), 500);
    appState.currentScreen = screen;
    if (params.matchId) appState.activeMatch = MATCHES.find(m => m.id === params.matchId) || null;
    if (params.contestId && appState.activeMatch) appState.activeContest = (CONTESTS[appState.activeMatch.id] || []).find(c => c.id === params.contestId) || null;
    window.scrollTo(0, 0);
    updateBottomNav(screen);
    // Render dynamic screens
    renderScreen(screen, params);
  }
}
function updateBottomNav(screen) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navMap = { home: 'nav-home', matches: 'nav-matches', contests: 'nav-matches', rewards: 'nav-rewards', wallet: 'nav-wallet', profile: 'nav-profile' };
  const navId = navMap[screen];
  if (navId) { const el = document.getElementById(navId); if (el) el.classList.add('active'); }
}
function renderScreen(screen, params) {
  const renderers = { home: renderHome, matches: renderMatches, 'contest-list': renderContestList, 'live-match': renderLiveMatch, leaderboard: renderLeaderboard, wallet: renderWallet, notifications: renderNotifications, 'my-contests': renderMyContests, 'my-predictions': renderMyPredictions, profile: renderProfile, rewards: renderRewards, 'fantasy-builder': renderFantasyBuilder, 'captain-select': renderCaptainSelect, 'team-preview': renderTeamPreview };
  if (renderers[screen]) renderers[screen](params);
}

// ── TOAST ────────────────────────────────────────────────────
function showToast(msg, type = 'info', duration = 3000) {
  const icons = { success: 'check_circle', error: 'error', info: 'info', warning: 'warning' };
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="material-symbols-outlined icon-sm icon-filled" style="color:${type==='success'?'#22c55e':type==='error'?'#ef4444':type==='warning'?'#eab308':'#60a5fa'}">${icons[type]}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; toast.style.transition = 'all 0.3s'; setTimeout(() => toast.remove(), 300); }, duration);
}

// ── MODAL ────────────────────────────────────────────────────
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}

// ── FORMATTERS ───────────────────────────────────────────────
function formatCurrency(n) { return '₹' + Number(n).toLocaleString('en-IN'); }
function formatOdds(n) { return n.toFixed(2) + 'x'; }
function timeAgo(ts) {
  const diff = Date.now() - ts;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago';
  if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago';
  return Math.floor(diff / 86400000) + 'd ago';
}
function timeUntil(ts) {
  const diff = ts - Date.now();
  if (diff <= 0) return 'Started';
  if (diff < 3600000) return Math.floor(diff / 60000) + 'm left';
  if (diff < 86400000) return Math.floor(diff / 3600000) + 'h left';
  return Math.floor(diff / 86400000) + 'd left';
}
function getRoleColor(role) {
  const map = { BAT: '#60a5fa', BOWL: '#f87171', ALL: '#a78bfa', WK: '#34d399' };
  return map[role] || '#94a3b8';
}
function getRoleLabel(role) {
  const map = { BAT: 'Batsman', BOWL: 'Bowler', ALL: 'All-Rounder', WK: 'Wicket Keeper' };
  return map[role] || role;
}
function getTotalBalance() { return appState.wallet.balance + appState.wallet.bonus + appState.wallet.winnings; }

// ── LIVE MOCK ────────────────────────────────────────────────
function startLiveUpdates() {
  setInterval(() => {
    const liveMatch = document.getElementById('live-score-display');
    if (!liveMatch || !appState.activeMatch || appState.activeMatch.status !== 'live') return;
    // Simulate score ticking
    const match = appState.activeMatch;
    if (match && match.score1) {
      const parts = match.score1.split('/');
      const runs = parseInt(parts[0]) + Math.floor(Math.random() * 3);
      const overs = match.overs2;
      const balls = Math.floor(Math.random() * 6);
      liveMatch.textContent = runs + '/' + parts[1];
    }
  }, 8000);
}
