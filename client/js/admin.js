// ============================================================
// CriceLite Premium — Admin Panel
// ============================================================

const ADMIN_STATS = {
  totalUsers: 48320,
  activeToday: 3841,
  totalRevenue: 18450000,
  pendingWithdrawals: 142,
  totalContests: 2840,
  liveMatches: 3,
  fraudAlerts: 4,
  depositsToday: 324000
};

const ADMIN_DEPOSITS = [
  { id: 'dep1', user: 'Priya Kapoor', email: 'priya@demo.com', amount: 5000, method: 'UPI', time: '5 min ago', status: 'pending' },
  { id: 'dep2', user: 'Arjun Singh', email: 'arjun@demo.com', amount: 2000, method: 'Card', time: '12 min ago', status: 'pending' },
  { id: 'dep3', user: 'Neha Sharma', email: 'neha@demo.com', amount: 10000, method: 'NetBanking', time: '1 hr ago', status: 'approved' },
  { id: 'dep4', user: 'Vikram Patel', email: 'vikram@demo.com', amount: 500, method: 'UPI', time: '2 hrs ago', status: 'approved' },
];

const ADMIN_WITHDRAWALS = [
  { id: 'wdl1', user: 'Rohan Mehta', email: 'rohan@demo.com', amount: 5000, method: 'Bank', accountLast4: '3821', time: '3 hrs ago', status: 'pending' },
  { id: 'wdl2', user: 'Priya Kapoor', email: 'priya@demo.com', amount: 12000, method: 'UPI', accountLast4: 'upi', time: '5 hrs ago', status: 'pending' },
  { id: 'wdl3', user: 'Karan Mehta', email: 'karan@demo.com', amount: 3500, method: 'Bank', accountLast4: '7742', time: '1 day ago', status: 'approved' },
];

const ADMIN_USERS = [
  { id: 'u1', name: 'Rohan Mehta', email: 'rohan@demo.com', joined: '2024-01-15', balance: 7800, status: 'active', contests: 87, winnings: 18500 },
  { id: 'u2', name: 'Priya Kapoor', email: 'priya@demo.com', joined: '2024-02-20', balance: 24000, status: 'active', contests: 142, winnings: 82000 },
  { id: 'u3', name: 'Arjun Singh', email: 'arjun@demo.com', joined: '2024-03-01', balance: 3200, status: 'active', contests: 55, winnings: 12000 },
  { id: 'u4', name: 'Neha Sharma', email: 'neha@demo.com', joined: '2024-03-15', balance: 800, status: 'active', contests: 21, winnings: 4500 },
  { id: 'u5', name: 'Vikram Patel', email: 'vikram@demo.com', joined: '2024-04-01', balance: 0, status: 'suspended', contests: 3, winnings: 0 },
];

const FRAUD_ALERTS = [
  { id: 'fr1', user: 'User #48201', type: 'Multiple accounts', risk: 'high', time: '20 min ago', detail: 'Same device, 3 accounts detected' },
  { id: 'fr2', user: 'User #47892', type: 'Unusual withdrawal', risk: 'medium', time: '2 hrs ago', detail: '₹50,000 withdrawal after joining 1 contest' },
  { id: 'fr3', user: 'User #46321', type: 'VPN detected', risk: 'low', time: '5 hrs ago', detail: 'Account accessed via VPN' },
  { id: 'fr4', user: 'User #45000', type: 'Rapid contest joins', risk: 'medium', time: '1 day ago', detail: '50 contests joined in 10 minutes' },
];

window.showAdminSection = function(section, btn) {
  document.querySelectorAll('.sidebar-item').forEach(s => s.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderAdmin(section);
};

window.renderAdmin = function(section = 'dashboard') {
  const main = document.getElementById('admin-main');
  if (!main) return;
  const renderers = {
    dashboard: renderAdminDashboard,
    matches: renderAdminMatches,
    contests: renderAdminContests,
    users: renderAdminUsers,
    deposits: renderAdminDeposits,
    withdrawals: renderAdminWithdrawals,
    analytics: renderAdminAnalytics,
    fraud: renderAdminFraud,
  };
  main.innerHTML = (renderers[section] || renderAdminDashboard)();
};

function adminTopBar(title) {
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;flex-wrap:wrap;gap:12px;">
      <div>
        <h1 class="font-display" style="font-size:24px;font-weight:800;">${title}</h1>
        <p style="font-size:13px;color:var(--color-outline);margin-top:2px;">${new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</p>
      </div>
      <div style="display:flex;gap:10px;align-items:center;">
        <div style="background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:6px 12px;display:flex;align-items:center;gap:6px;">
          <span class="live-pulse" style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;"></span>
          <span style="font-size:12px;font-weight:700;color:#f87171;">${ADMIN_STATS.liveMatches} Live</span>
        </div>
        <button onclick="logout()" class="btn btn-ghost btn-sm"><span class="material-symbols-outlined icon-sm">logout</span> Logout</button>
      </div>
    </div>
  `;
}

function statCard(icon, label, value, sub, color = '#60a5fa', trend = null) {
  return `
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
        <div style="width:44px;height:44px;border-radius:14px;background:${color}18;border:1px solid ${color}30;display:flex;align-items:center;justify-content:center;">
          <span class="material-symbols-outlined icon-filled" style="color:${color};">${icon}</span>
        </div>
        ${trend ? `<span style="font-size:11px;font-weight:700;color:${trend>0?'#86efac':'#fca5a5'};background:${trend>0?'rgba(34,197,94,0.12)':'rgba(239,68,68,0.12)'};padding:3px 8px;border-radius:99px;">${trend>0?'↑':'↓'} ${Math.abs(trend)}%</span>` : ''}
      </div>
      <p class="text-label text-muted" style="margin-bottom:4px;">${label}</p>
      <p class="font-display" style="font-size:26px;font-weight:900;color:white;">${value}</p>
      ${sub ? `<p style="font-size:12px;color:var(--color-outline);margin-top:3px;">${sub}</p>` : ''}
    </div>
  `;
}

function renderAdminDashboard() {
  return `
    ${adminTopBar('Dashboard')}
    <!-- Stats Grid -->
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-bottom:28px;">
      ${statCard('group', 'Total Users', ADMIN_STATS.totalUsers.toLocaleString(), ADMIN_STATS.activeToday.toLocaleString() + ' active today', '#60a5fa', 12)}
      ${statCard('currency_rupee', 'Total Revenue', '₹' + (ADMIN_STATS.totalRevenue/100000).toFixed(1) + 'L', 'All time', '#86efac', 8)}
      ${statCard('sports_cricket', 'Total Contests', ADMIN_STATS.totalContests.toLocaleString(), '3 live now', '#c084fc', 5)}
      ${statCard('arrow_upward', 'Pending Withdrawals', ADMIN_STATS.pendingWithdrawals, 'Needs approval', '#fbbf24', null)}
      ${statCard('add_circle', 'Deposits Today', '₹' + (ADMIN_STATS.depositsToday/1000).toFixed(0) + 'K', '148 transactions', '#34d399', 22)}
      ${statCard('security', 'Fraud Alerts', ADMIN_STATS.fraudAlerts, 'Needs review', '#f87171', null)}
    </div>

    <!-- Recent activity + quick actions -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:28px;">
      <!-- Pending Withdrawals -->
      <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
        <div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center;">
          <p style="font-weight:700;">Pending Withdrawals</p>
          <button onclick="showAdminSection('withdrawals', null)" style="font-size:12px;color:#60a5fa;font-weight:600;background:none;border:none;cursor:pointer;">View All</button>
        </div>
        ${ADMIN_WITHDRAWALS.filter(w => w.status === 'pending').map(w => `
          <div style="padding:12px 20px;border-bottom:1px solid rgba(255,255,255,0.04);display:flex;align-items:center;gap:10px;">
            <div style="flex:1;">
              <p style="font-size:13px;font-weight:600;">${w.user}</p>
              <p style="font-size:11px;color:var(--color-outline);">${w.method} • ${w.time}</p>
            </div>
            <span style="font-family:'Lexend',sans-serif;font-weight:700;color:#fbbf24;">₹${w.amount.toLocaleString()}</span>
            <div style="display:flex;gap:6px;">
              <button onclick="approveWithdrawal('${w.id}')" style="background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.3);color:#86efac;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">✓</button>
              <button onclick="rejectWithdrawal('${w.id}')" style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">✕</button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Fraud Alerts -->
      <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
        <div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center;">
          <p style="font-weight:700;">🚨 Fraud Alerts</p>
          <button onclick="showAdminSection('fraud', null)" style="font-size:12px;color:#60a5fa;font-weight:600;background:none;border:none;cursor:pointer;">View All</button>
        </div>
        ${FRAUD_ALERTS.slice(0,3).map(f => `
          <div style="padding:12px 20px;border-bottom:1px solid rgba(255,255,255,0.04);display:flex;align-items:center;gap:10px;">
            <span style="background:${f.risk==='high'?'rgba(239,68,68,0.15)':f.risk==='medium'?'rgba(245,158,11,0.15)':'rgba(37,99,235,0.15)'};color:${f.risk==='high'?'#f87171':f.risk==='medium'?'#fbbf24':'#93c5fd'};padding:3px 8px;border-radius:6px;font-size:10px;font-weight:700;text-transform:uppercase;flex-shrink:0;">${f.risk}</span>
            <div style="flex:1;min-width:0;">
              <p style="font-size:13px;font-weight:600;">${f.type}</p>
              <p style="font-size:11px;color:var(--color-outline);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f.detail}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Live Matches Overview -->
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
      <div style="padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center;">
        <p style="font-weight:700;">Live Matches Overview</p>
        <div style="display:flex;align-items:center;gap:6px;"><span class="live-pulse" style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block;"></span><span style="font-size:11px;font-weight:700;color:#f87171;">LIVE</span></div>
      </div>
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:600px;">
          <thead><tr><th>Match</th><th>League</th><th>Score</th><th>Contests</th><th>Players</th><th>Revenue</th><th>Status</th></tr></thead>
          <tbody>
            ${MATCHES.filter(m => m.status === 'live').map(m => `
              <tr>
                <td style="font-weight:600;">${m.team1.short} vs ${m.team2.short}</td>
                <td><span class="chip chip-${m.league.toLowerCase()}">${m.league}</span></td>
                <td style="font-family:'Lexend',sans-serif;font-weight:700;">${m.score1 || '-'} / ${m.score2 || '-'}</td>
                <td>${(CONTESTS[m.id] || []).length}</td>
                <td>${m.filled.toLocaleString()}</td>
                <td style="color:#86efac;">₹${(m.filled * 49 / 100).toFixed(0)}K</td>
                <td><span class="chip chip-live">LIVE</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminMatches() {
  return `
    ${adminTopBar('Manage Matches')}
    <div style="display:flex;justify-content:flex-end;margin-bottom:16px;">
      <button class="btn btn-primary" onclick="showToast('Create match modal — connect to backend','info')">
        <span class="material-symbols-outlined icon-sm">add</span> Add Match
      </button>
    </div>
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:700px;">
          <thead><tr><th>Match</th><th>League</th><th>Venue</th><th>Time</th><th>Status</th><th>Contests</th><th>Actions</th></tr></thead>
          <tbody>
            ${MATCHES.map(m => `
              <tr>
                <td>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:18px;">${m.team1.emoji}</span>
                    <span style="font-weight:600;">${m.team1.short} vs ${m.team2.short}</span>
                    <span style="font-size:18px;">${m.team2.emoji}</span>
                  </div>
                </td>
                <td><span class="chip chip-${m.league.toLowerCase().replace(' ','-')}">${m.league}</span></td>
                <td style="font-size:12px;color:var(--color-outline);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.venue}</td>
                <td style="font-size:12px;">${m.time}</td>
                <td><span class="chip chip-${m.status}">${m.status.toUpperCase()}</span></td>
                <td style="font-weight:600;">${(CONTESTS[m.id] || []).length}</td>
                <td>
                  <div style="display:flex;gap:6px;">
                    <button onclick="showToast('Edit match — API call','info')" style="background:rgba(37,99,235,0.15);border:1px solid rgba(37,99,235,0.3);color:#93c5fd;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Edit</button>
                    <button onclick="showToast('Match deleted','success')" style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Delete</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminContests() {
  const allContests = Object.entries(CONTESTS).flatMap(([matchId, contests]) =>
    contests.map(c => ({ ...c, matchId, match: MATCHES.find(m => m.id === matchId) }))
  );
  return `
    ${adminTopBar('Manage Contests')}
    <div style="display:flex;justify-content:flex-end;margin-bottom:16px;">
      <button class="btn btn-primary" onclick="showToast('Create contest — connect to backend','info')">
        <span class="material-symbols-outlined icon-sm">add</span> Create Contest
      </button>
    </div>
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:700px;">
          <thead><tr><th>Contest</th><th>Match</th><th>Entry</th><th>Prize Pool</th><th>Filled</th><th>Revenue</th><th>Actions</th></tr></thead>
          <tbody>
            ${allContests.map(c => {
              const fill = Math.round((c.filledSlots / c.totalSlots) * 100);
              return `
                <tr>
                  <td style="font-weight:600;">${c.name}</td>
                  <td style="font-size:12px;">${c.match ? c.match.team1.short + ' vs ' + c.match.team2.short : '-'}</td>
                  <td>${c.entry === 0 ? '<span style="color:#86efac;font-weight:700;">FREE</span>' : '₹' + c.entry}</td>
                  <td style="font-family:\'Lexend\',sans-serif;font-weight:700;color:#fbbf24;">₹${(c.prize/100000).toFixed(1)}L</td>
                  <td>
                    <div>
                      <div class="progress-bar" style="width:80px;margin-bottom:3px;"><div class="progress-fill progress-blue" style="width:${fill}%;"></div></div>
                      <span style="font-size:10px;color:var(--color-outline);">${c.filledSlots}/${c.totalSlots}</span>
                    </div>
                  </td>
                  <td style="color:#86efac;">₹${(c.filledSlots * c.entry / 1000).toFixed(1)}K</td>
                  <td>
                    <button onclick="showToast('Contest updated','success')" style="background:rgba(37,99,235,0.15);border:1px solid rgba(37,99,235,0.3);color:#93c5fd;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Edit</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminUsers() {
  return `
    ${adminTopBar('User Management')}
    <!-- Search -->
    <div class="input-group" style="margin-bottom:16px;">
      <span class="input-icon material-symbols-outlined icon-sm">search</span>
      <input class="input input-with-icon" placeholder="Search by name or email..." oninput="filterAdminUsers(this.value)">
    </div>
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;" id="admin-users-table">
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:700px;">
          <thead><tr><th>User</th><th>Joined</th><th>Balance</th><th>Contests</th><th>Winnings</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody id="admin-users-body">
            ${renderAdminUsersRows(ADMIN_USERS)}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminUsersRows(users) {
  return users.map(u => `
    <tr>
      <td>
        <div>
          <p style="font-weight:600;">${u.name}</p>
          <p style="font-size:11px;color:var(--color-outline);">${u.email}</p>
        </div>
      </td>
      <td style="font-size:12px;">${u.joined}</td>
      <td style="font-family:'Lexend',sans-serif;font-weight:700;">₹${u.balance.toLocaleString()}</td>
      <td>${u.contests}</td>
      <td style="color:#86efac;font-weight:600;">₹${u.winnings.toLocaleString()}</td>
      <td><span class="chip ${u.status === 'active' ? 'chip-win' : 'chip-loss'}">${u.status.toUpperCase()}</span></td>
      <td>
        <div style="display:flex;gap:6px;">
          <button onclick="showToast('User details — API','info')" style="background:rgba(37,99,235,0.15);border:1px solid rgba(37,99,235,0.3);color:#93c5fd;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">View</button>
          <button onclick="showToast('${u.status === 'active' ? 'User suspended' : 'User activated'}','${u.status === 'active' ? 'warning' : 'success'}')" style="background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.25);color:#fbbf24;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">${u.status === 'active' ? 'Suspend' : 'Activate'}</button>
        </div>
      </td>
    </tr>
  `).join('');
}

window.filterAdminUsers = function(query) {
  const q = query.toLowerCase();
  const filtered = ADMIN_USERS.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  const body = document.getElementById('admin-users-body');
  if (body) body.innerHTML = renderAdminUsersRows(filtered);
};

function renderAdminDeposits() {
  return `
    ${adminTopBar('Approve Deposits')}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px;">
      ${statCard('pending', 'Pending', ADMIN_DEPOSITS.filter(d=>d.status==='pending').length, 'Awaiting approval', '#fbbf24')}
      ${statCard('check_circle', 'Approved Today', ADMIN_DEPOSITS.filter(d=>d.status==='approved').length, 'Last 24 hours', '#86efac')}
      ${statCard('currency_rupee', 'Total Today', '₹' + ADMIN_DEPOSITS.reduce((s,d)=>s+d.amount,0).toLocaleString(), 'All deposits', '#60a5fa')}
    </div>
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:600px;">
          <thead><tr><th>User</th><th>Amount</th><th>Method</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${ADMIN_DEPOSITS.map(d => `
              <tr id="dep-row-${d.id}">
                <td>
                  <p style="font-weight:600;">${d.user}</p>
                  <p style="font-size:11px;color:var(--color-outline);">${d.email}</p>
                </td>
                <td style="font-family:'Lexend',sans-serif;font-weight:700;color:#86efac;">₹${d.amount.toLocaleString()}</td>
                <td>${d.method}</td>
                <td style="font-size:12px;color:var(--color-outline);">${d.time}</td>
                <td><span class="chip chip-${d.status === 'approved' ? 'win' : 'pending'}">${d.status.toUpperCase()}</span></td>
                <td>
                  ${d.status === 'pending' ? `
                    <div style="display:flex;gap:6px;">
                      <button onclick="approveDeposit('${d.id}')" style="background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.3);color:#86efac;padding:5px 12px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Approve</button>
                      <button onclick="rejectDeposit('${d.id}')" style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171;padding:5px 12px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Reject</button>
                    </div>
                  ` : '<span style="color:var(--color-outline);font-size:12px;">—</span>'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminWithdrawals() {
  return `
    ${adminTopBar('Approve Withdrawals')}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px;">
      ${statCard('hourglass_empty', 'Pending', ADMIN_WITHDRAWALS.filter(w=>w.status==='pending').length, 'Awaiting approval', '#fbbf24')}
      ${statCard('check_circle', 'Approved', ADMIN_WITHDRAWALS.filter(w=>w.status==='approved').length, 'This week', '#86efac')}
      ${statCard('currency_rupee', 'Total Pending', '₹' + ADMIN_WITHDRAWALS.filter(w=>w.status==='pending').reduce((s,w)=>s+w.amount,0).toLocaleString(), 'To be disbursed', '#f87171')}
    </div>
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:600px;">
          <thead><tr><th>User</th><th>Amount</th><th>Method</th><th>Submitted</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${ADMIN_WITHDRAWALS.map(w => `
              <tr id="wdl-row-${w.id}">
                <td>
                  <p style="font-weight:600;">${w.user}</p>
                  <p style="font-size:11px;color:var(--color-outline);">${w.email}</p>
                </td>
                <td style="font-family:'Lexend',sans-serif;font-weight:700;color:#fbbf24;">₹${w.amount.toLocaleString()}</td>
                <td>${w.method} ****${w.accountLast4}</td>
                <td style="font-size:12px;color:var(--color-outline);">${w.time}</td>
                <td><span class="chip chip-${w.status === 'approved' ? 'win' : 'pending'}">${w.status.toUpperCase()}</span></td>
                <td>
                  ${w.status === 'pending' ? `
                    <div style="display:flex;gap:6px;">
                      <button onclick="approveWithdrawal('${w.id}')" style="background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.3);color:#86efac;padding:5px 12px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Approve</button>
                      <button onclick="rejectWithdrawal('${w.id}')" style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171;padding:5px 12px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Reject</button>
                    </div>
                  ` : '<span style="color:var(--color-outline);font-size:12px;">Processed</span>'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAdminAnalytics() {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const revenues = [820000,940000,1100000,1350000,1200000,1580000,1720000,1900000,2100000,2350000,2600000,2900000];
  const users = [3200,4100,5800,7200,6900,9400,11200,13800,16400,19200,22800,27100];
  const maxRev = Math.max(...revenues);
  const maxUsers = Math.max(...users);

  return `
    ${adminTopBar('Revenue Analytics')}

    <!-- Summary cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;margin-bottom:28px;">
      ${statCard('currency_rupee', 'Total Revenue', '₹1.84 Cr', 'All time', '#86efac', 18)}
      ${statCard('trending_up', 'This Month', '₹29 L', 'May 2025', '#60a5fa', 11)}
      ${statCard('group', 'New Users', '4,312', 'This month', '#c084fc', 24)}
      ${statCard('sports_cricket', 'Contests Played', '18,420', 'This month', '#fbbf24', 7)}
    </div>

    <!-- Revenue Bar Chart -->
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:20px;margin-bottom:20px;">
      <p style="font-weight:700;margin-bottom:4px;">Monthly Revenue (2024–25)</p>
      <p style="font-size:12px;color:var(--color-outline);margin-bottom:20px;">Platform revenue in ₹</p>
      <div style="display:flex;align-items:flex-end;gap:6px;height:160px;">
        ${revenues.map((r,i) => `
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;">
            <div style="flex:1;display:flex;align-items:flex-end;width:100%;">
              <div style="width:100%;height:${Math.round((r/maxRev)*100)}%;background:linear-gradient(180deg,#2563eb,#1d4ed8);border-radius:6px 6px 0 0;min-height:4px;transition:height 0.6s ease;cursor:pointer;" title="₹${(r/100000).toFixed(1)}L"></div>
            </div>
            <span style="font-size:9px;color:var(--color-outline);">${months[i]}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- User Growth -->
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:20px;">
      <p style="font-weight:700;margin-bottom:4px;">User Growth</p>
      <p style="font-size:12px;color:var(--color-outline);margin-bottom:20px;">Cumulative registered users</p>
      <div style="display:flex;align-items:flex-end;gap:6px;height:120px;">
        ${users.map((u,i) => `
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;">
            <div style="flex:1;display:flex;align-items:flex-end;width:100%;">
              <div style="width:100%;height:${Math.round((u/maxUsers)*100)}%;background:linear-gradient(180deg,#7c3aed,#a855f7);border-radius:6px 6px 0 0;min-height:4px;" title="${u.toLocaleString()} users"></div>
            </div>
            <span style="font-size:9px;color:var(--color-outline);">${months[i]}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminFraud() {
  return `
    ${adminTopBar('Fraud Monitoring')}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px;">
      ${statCard('security', 'Total Alerts', FRAUD_ALERTS.length, 'Last 24 hours', '#f87171')}
      ${statCard('dangerous', 'High Risk', FRAUD_ALERTS.filter(f=>f.risk==='high').length, 'Immediate action', '#f87171')}
      ${statCard('warning', 'Medium Risk', FRAUD_ALERTS.filter(f=>f.risk==='medium').length, 'Monitor closely', '#fbbf24')}
    </div>
    <div style="background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table class="data-table" style="min-width:600px;">
          <thead><tr><th>Risk</th><th>User</th><th>Type</th><th>Detail</th><th>Time</th><th>Actions</th></tr></thead>
          <tbody>
            ${FRAUD_ALERTS.map(f => `
              <tr>
                <td><span class="chip ${f.risk==='high'?'chip-loss':f.risk==='medium'?'chip-pending':'chip-upcoming'}">${f.risk.toUpperCase()}</span></td>
                <td style="font-weight:600;">${f.user}</td>
                <td>${f.type}</td>
                <td style="font-size:12px;color:var(--color-outline);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f.detail}</td>
                <td style="font-size:12px;color:var(--color-outline);">${f.time}</td>
                <td>
                  <div style="display:flex;gap:6px;">
                    <button onclick="showToast('Account suspended','warning')" style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Suspend</button>
                    <button onclick="showToast('Alert dismissed','info')" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:var(--color-outline);padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Dismiss</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ── Quick actions ────────────────────────────────────────────
window.approveDeposit = function(id) {
  const row = document.getElementById('dep-row-' + id);
  if (row) {
    const statusCell = row.querySelector('td:nth-child(5)');
    const actionCell = row.querySelector('td:nth-child(6)');
    if (statusCell) statusCell.innerHTML = '<span class="chip chip-win">APPROVED</span>';
    if (actionCell) actionCell.innerHTML = '<span style="color:var(--color-outline);font-size:12px;">—</span>';
  }
  showToast('Deposit approved & credited to user wallet ✓', 'success');
};
window.rejectDeposit = function(id) {
  const row = document.getElementById('dep-row-' + id);
  if (row) row.style.opacity = '0.4';
  showToast('Deposit rejected & user notified', 'warning');
};
window.approveWithdrawal = function(id) {
  const row = document.getElementById('wdl-row-' + id);
  if (row) {
    const statusCell = row.querySelector('td:nth-child(5)');
    const actionCell = row.querySelector('td:nth-child(6)');
    if (statusCell) statusCell.innerHTML = '<span class="chip chip-win">APPROVED</span>';
    if (actionCell) actionCell.innerHTML = '<span style="color:var(--color-outline);font-size:12px;">Processed</span>';
  }
  showToast('Withdrawal approved & processing initiated ✓', 'success');
};
window.rejectWithdrawal = function(id) {
  const row = document.getElementById('wdl-row-' + id);
  if (row) row.style.opacity = '0.4';
  showToast('Withdrawal rejected & amount refunded to wallet', 'warning');
};
