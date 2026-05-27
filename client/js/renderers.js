// ============================================================
// CriceLite Premium - Screen Renderers
// ============================================================

function renderHome() {
  const el = document.getElementById('home-content');
  if (!el) return;
  const user = appState.currentUser;
  const liveMatches = MATCHES.filter(m => m.status === 'live');
  const upcomingMatches = MATCHES.filter(m => m.status === 'upcoming');

  el.innerHTML = `
    <!-- Hero Wallet Banner -->
    <div class="glass-card rounded-2xl p-5 mb-5 relative overflow-hidden" style="background:linear-gradient(135deg,rgba(29,78,216,0.4),rgba(37,99,235,0.2));border:1px solid rgba(37,99,235,0.3)">
      <div style="position:absolute;top:-40px;right:-40px;width:180px;height:180px;background:radial-gradient(circle,rgba(37,99,235,0.3),transparent);border-radius:50%;pointer-events:none"></div>
      <div class="flex justify-between items-start">
        <div>
          <p class="text-label text-muted mb-1">Total Balance</p>
          <p class="font-display" style="font-size:32px;font-weight:800;color:white">${formatCurrency(getTotalBalance())}</p>
          <div class="flex gap-3 mt-2">
            <span class="text-xs text-muted">Cash: <span style="color:#93c5fd">${formatCurrency(appState.wallet.balance)}</span></span>
            <span class="text-xs text-muted">Bonus: <span style="color:#fbbf24">${formatCurrency(appState.wallet.bonus)}</span></span>
            <span class="text-xs text-muted">Won: <span style="color:#86efac">${formatCurrency(appState.wallet.winnings)}</span></span>
          </div>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-secondary" onclick="navigateTo('add-money')"><span class="material-symbols-outlined icon-sm">add</span> Add</button>
          <button class="btn btn-sm btn-ghost" onclick="navigateTo('withdraw')"><span class="material-symbols-outlined icon-sm">arrow_upward</span></button>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="section">
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
        ${[
          {icon:'sports_cricket',label:'My Teams',screen:'my-contests'},
          {icon:'leaderboard',label:'Ranks',screen:'leaderboard'},
          {icon:'psychology',label:'Predict',screen:'matches'},
          {icon:'card_giftcard',label:'Rewards',screen:'rewards'}
        ].map(a => `
          <button onclick="navigateTo('${a.screen}')" style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:14px;cursor:pointer;transition:all 0.2s;color:white">
            <span class="material-symbols-outlined icon-filled" style="color:#93c5fd;font-size:26px">${a.icon}</span>
            <span style="font-size:11px;font-weight:600;color:var(--color-on-surface-variant)">${a.label}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- Live Matches -->
    ${liveMatches.length ? `
    <div class="section">
      <div class="section-header">
        <span class="section-title">🔴 Live Now</span>
        <a class="section-link" href="#" onclick="navigateTo('matches');return false">See All</a>
      </div>
      <div class="scroll-x" style="display:flex;gap:12px;padding-bottom:4px">
        ${liveMatches.map(m => renderMatchCardCompact(m)).join('')}
      </div>
    </div>` : ''}

    <!-- Upcoming Matches -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">Upcoming Matches</span>
        <a class="section-link" href="#" onclick="navigateTo('matches');return false">All Matches</a>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        ${upcomingMatches.slice(0,4).map(m => renderMatchCardFull(m)).join('')}
      </div>
    </div>

    <!-- My Active Contests -->
    <div class="section">
      <div class="section-header">
        <span class="section-title">My Contests</span>
        <a class="section-link" href="#" onclick="navigateTo('my-contests');return false">View All</a>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${MY_CONTESTS_DATA.slice(0,2).map(c => `
          <div class="contest-card" onclick="navigateTo('my-contests')">
            <div class="contest-card-header" style="display:flex;justify-content:space-between;align-items:center">
              <div>
                <span class="text-label text-muted">${c.league}</span>
                <p style="font-weight:700;margin-top:2px">${c.matchName}</p>
              </div>
              <span class="chip chip-${c.matchStatus}">${c.matchStatus.toUpperCase()}</span>
            </div>
            <div class="contest-card-body" style="display:flex;justify-content:space-between;align-items:center">
              <div>
                <p style="font-size:13px;color:var(--color-outline)">${c.contestName}</p>
                <p style="font-weight:600;margin-top:2px">${c.teamName}</p>
              </div>
              ${c.matchStatus === 'live' ? `<div style="text-align:right"><p class="text-label text-muted">Points</p><p class="font-display" style="font-size:22px;font-weight:800;color:#60a5fa">${c.points}</p></div>` : c.matchStatus === 'completed' ? `<div style="text-align:right"><p class="text-label text-muted">Prize Won</p><p class="font-display" style="font-size:20px;font-weight:800;color:#86efac">${formatCurrency(c.prize)}</p></div>` : `<div style="text-align:right"><p class="text-label text-muted">Entry</p><p style="font-weight:700;color:#fbbf24">${c.entry === 0 ? 'FREE' : formatCurrency(c.entry)}</p></div>`}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderMatchCardCompact(m) {
  return `
    <div onclick="navigateTo('contest-list',{matchId:'${m.id}'})" style="min-width:240px;background:rgba(30,31,39,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:14px;cursor:pointer;flex-shrink:0">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <span class="chip chip-${m.status}">${m.league}</span>
        ${m.status === 'live' ? `<div style="display:flex;align-items:center;gap:4px"><span class="live-pulse" style="width:6px;height:6px;border-radius:50%;background:#ef4444;display:inline-block"></span><span style="font-size:10px;font-weight:700;color:#f87171">LIVE</span></div>` : ''}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <div style="text-align:center;flex:1">
          <div style="font-size:22px;margin-bottom:2px">${m.team1.emoji}</div>
          <p style="font-weight:700;font-size:13px">${m.team1.short}</p>
          ${m.score1 ? `<p style="font-family:Lexend;font-weight:800;font-size:13px;color:#93c5fd">${m.score1}</p>` : ''}
        </div>
        <div style="text-align:center;color:var(--color-outline);font-size:11px;font-weight:700">VS</div>
        <div style="text-align:center;flex:1">
          <div style="font-size:22px;margin-bottom:2px">${m.team2.emoji}</div>
          <p style="font-weight:700;font-size:13px">${m.team2.short}</p>
          ${m.score2 ? `<p style="font-family:Lexend;font-weight:800;font-size:13px;color:#93c5fd">${m.score2}</p>` : ''}
        </div>
      </div>
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:11px;color:var(--color-outline)">${m.prizes}</span>
        <span style="font-size:11px;font-weight:600;color:#fbbf24">Join →</span>
      </div>
    </div>
  `;
}

function renderMatchCardFull(m) {
  const fillPct = Math.round((m.filled / m.slots) * 100);
  return `
    <div class="match-card" onclick="navigateTo('contest-list',{matchId:'${m.id}'})">
      <div style="padding:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <span class="chip chip-${m.league.toLowerCase().replace(' ','-')}">${m.league}</span>
          <span style="font-size:12px;color:var(--color-outline)">${m.venue.split(',')[0]}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <div style="flex:1;display:flex;align-items:center;gap:10px">
            <div class="team-logo" style="background:${m.team1.color}22;color:${m.team1.color};border:1px solid ${m.team1.color}44;font-size:14px;width:44px;height:44px">${m.team1.emoji}</div>
            <div>
              <p style="font-weight:700">${m.team1.name}</p>
              ${m.score1 ? `<p style="font-family:Lexend;font-weight:800;font-size:15px;color:white">${m.score1} <span style="font-size:11px;color:var(--color-outline)">(${m.overs1})</span></p>` : ''}
            </div>
          </div>
          <div style="text-align:center;padding:6px 10px;background:rgba(255,255,255,0.04);border-radius:8px">
            <p style="font-size:11px;font-weight:700;color:var(--color-outline)">VS</p>
            <p style="font-size:11px;font-weight:600;color:var(--color-on-surface-variant);margin-top:2px">${m.status === 'live' ? '<span style="color:#f87171">●</span> LIVE' : m.time}</p>
          </div>
          <div style="flex:1;display:flex;align-items:center;gap:10px;flex-direction:row-reverse">
            <div class="team-logo" style="background:${m.team2.color}22;color:${m.team2.color};border:1px solid ${m.team2.color}44;font-size:14px;width:44px;height:44px">${m.team2.emoji}</div>
            <div style="text-align:right">
              <p style="font-weight:700">${m.team2.name}</p>
              ${m.score2 ? `<p style="font-family:Lexend;font-weight:800;font-size:15px;color:white">${m.score2} <span style="font-size:11px;color:var(--color-outline)">(${m.overs2})</span></p>` : ''}
            </div>
          </div>
        </div>
      </div>
      <div style="padding:10px 16px 14px;border-top:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center">
        <div>
          <p class="text-label text-muted">Prize Pool</p>
          <p style="font-family:Lexend;font-weight:800;font-size:16px;color:#fbbf24">${m.prizes}</p>
        </div>
        <div style="text-align:center">
          <div class="progress-bar" style="width:100px;margin-bottom:4px"><div class="progress-fill progress-blue" style="width:${fillPct}%"></div></div>
          <p style="font-size:10px;color:var(--color-outline)">${m.filled.toLocaleString()} / ${m.slots.toLocaleString()} joined</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();navigateTo('contest-list',{matchId:'${m.id}'})">Join Now</button>
      </div>
    </div>
  `;
}

function renderMatches() {
  const el = document.getElementById('matches-content');
  if (!el) return;
  const leagues = ['All', 'IPL', 'T20I', 'ODI', 'Test', 'PSL', 'BBL', 'The Hundred'];

  el.innerHTML = `
    <!-- League filter -->
    <div class="scroll-x" style="display:flex;gap:8px;padding-bottom:4px;margin-bottom:16px">
      ${leagues.map((l,i) => `
        <button onclick="filterMatches('${l}', this)" class="chip ${i===0?'chip-ipl':''}" data-league="${l}" style="${i===0?'background:rgba(37,99,235,0.2);color:#93c5fd;border-color:rgba(37,99,235,0.4)':'background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.1);color:var(--color-outline)'};white-space:nowrap;cursor:pointer;padding:8px 16px">${l}</button>
      `).join('')}
    </div>

    <!-- Live matches section -->
    <div id="live-section">
      <div class="section-header"><span class="section-title">🔴 Live Matches</span></div>
      <div id="live-matches-list" style="display:flex;flex-direction:column;gap:12px">
        ${MATCHES.filter(m => m.status === 'live').map(renderMatchCardFull).join('')}
      </div>
    </div>

    <!-- Upcoming section -->
    <div id="upcoming-section" style="margin-top:24px">
      <div class="section-header"><span class="section-title">Upcoming Matches</span></div>
      <div id="upcoming-matches-list" style="display:flex;flex-direction:column;gap:12px">
        ${MATCHES.filter(m => m.status === 'upcoming').map(renderMatchCardFull).join('')}
      </div>
    </div>

    <!-- Completed section -->
    <div id="completed-section" style="margin-top:24px">
      <div class="section-header"><span class="section-title">Recent Results</span></div>
      <div id="completed-matches-list" style="display:flex;flex-direction:column;gap:12px">
        ${MATCHES.filter(m => m.status === 'completed').map(renderMatchCardFull).join('')}
      </div>
    </div>
  `;
}

window.filterMatches = function(league, btn) {
  document.querySelectorAll('[data-league]').forEach(b => {
    b.style.background = 'rgba(255,255,255,0.05)';
    b.style.borderColor = 'rgba(255,255,255,0.1)';
    b.style.color = 'var(--color-outline)';
  });
  btn.style.background = 'rgba(37,99,235,0.2)';
  btn.style.borderColor = 'rgba(37,99,235,0.4)';
  btn.style.color = '#93c5fd';
  const filtered = league === 'All' ? MATCHES : MATCHES.filter(m => m.league === league);
  const live = filtered.filter(m => m.status === 'live');
  const upcoming = filtered.filter(m => m.status === 'upcoming');
  const completed = filtered.filter(m => m.status === 'completed');
  const liveEl = document.getElementById('live-matches-list');
  const upEl = document.getElementById('upcoming-matches-list');
  const compEl = document.getElementById('completed-matches-list');
  if (liveEl) liveEl.innerHTML = live.length ? live.map(renderMatchCardFull).join('') : '<p style="color:var(--color-outline);text-align:center;padding:20px">No live matches</p>';
  if (upEl) upEl.innerHTML = upcoming.length ? upcoming.map(renderMatchCardFull).join('') : '<p style="color:var(--color-outline);text-align:center;padding:20px">No upcoming matches</p>';
  if (compEl) compEl.innerHTML = completed.length ? completed.map(renderMatchCardFull).join('') : '<p style="color:var(--color-outline);text-align:center;padding:20px">No completed matches</p>';
};

function renderContestList(params) {
  const el = document.getElementById('contest-list-content');
  if (!el || !appState.activeMatch) return;
  const match = appState.activeMatch;
  const contests = CONTESTS[match.id] || [];
  const predictions = PREDICTIONS[match.id];

  el.innerHTML = `
    <!-- Match Header -->
    <div class="glass-card rounded-2xl p-5 mb-5" style="background:linear-gradient(135deg,rgba(15,15,25,0.9),rgba(25,25,45,0.9))">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <span class="chip chip-${match.league.toLowerCase()}">${match.league}</span>
        <span class="chip chip-${match.status}">${match.status.toUpperCase()}</span>
      </div>
      <div style="display:flex;align-items:center;gap:16px">
        <div style="flex:1;text-align:center">
          <div style="font-size:36px;margin-bottom:4px">${match.team1.emoji}</div>
          <p style="font-family:Lexend;font-weight:800;font-size:20px">${match.team1.short}</p>
          ${match.score1 ? `<p style="font-family:Lexend;font-size:22px;font-weight:900;color:white">${match.score1}</p><p style="font-size:11px;color:var(--color-outline)">${match.overs1} Ovs</p>` : ''}
        </div>
        <div style="text-align:center">
          <p style="font-size:12px;font-weight:700;color:var(--color-outline)">VS</p>
          ${match.status === 'upcoming' ? `<p style="font-size:12px;font-weight:600;color:#fbbf24;margin-top:4px">${match.time}</p>` : ''}
        </div>
        <div style="flex:1;text-align:center">
          <div style="font-size:36px;margin-bottom:4px">${match.team2.emoji}</div>
          <p style="font-family:Lexend;font-weight:800;font-size:20px">${match.team2.short}</p>
          ${match.score2 ? `<p style="font-family:Lexend;font-size:22px;font-weight:900;color:white">${match.score2}</p><p style="font-size:11px;color:var(--color-outline)">${match.overs2} Ovs</p>` : ''}
        </div>
      </div>
      <p style="text-align:center;font-size:12px;color:var(--color-outline);margin-top:10px">${match.venue}</p>
    </div>

    <!-- Tab: Fantasy / Prediction -->
    <div class="tabs mb-4" id="contest-tabs">
      <div class="tab active" onclick="switchContestTab('fantasy', this)">Fantasy Teams</div>
      <div class="tab" onclick="switchContestTab('predict', this)">Predictions</div>
      ${match.status === 'live' ? `<div class="tab" onclick="navigateTo('live-match',{matchId:'${match.id}'})">Live</div>` : ''}
    </div>

    <!-- Fantasy Contests -->
    <div id="fantasy-tab">
      <div style="display:flex;flex-direction:column;gap:12px">
        ${contests.map(c => renderContestCard(c, match)).join('')}
        ${contests.length === 0 ? '<p style="text-align:center;padding:40px;color:var(--color-outline)">No contests available</p>' : ''}
      </div>
    </div>

    <!-- Prediction Tab (hidden) -->
    <div id="predict-tab" class="hidden">
      ${predictions ? renderPredictionPanel(match, predictions) : '<p style="text-align:center;padding:40px;color:var(--color-outline)">Predictions not available for this match</p>'}
    </div>
  `;
}

window.switchContestTab = function(tab, btn) {
  document.querySelectorAll('#contest-tabs .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('fantasy-tab').classList.toggle('hidden', tab !== 'fantasy');
  document.getElementById('predict-tab').classList.toggle('hidden', tab !== 'predict');
};

function renderContestCard(c, match) {
  const fillPct = Math.round((c.filledSlots / c.totalSlots) * 100);
  const typeColors = { mega: '#f59e0b', wta: '#ef4444', dym: '#22c55e', practice: '#8b5cf6', h2h: '#3b82f6' };
  const typeLabels = { mega: 'MEGA', wta: '1st TAKES ALL', dym: '50% WIN', practice: 'PRACTICE', h2h: 'HEAD2HEAD' };
  return `
    <div class="contest-card" onclick="openModal('modal-contest-${c.id}')">
      <div class="contest-card-header">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="background:${typeColors[c.type] || '#3b82f6'}22;color:${typeColors[c.type] || '#3b82f6'};border:1px solid ${typeColors[c.type] || '#3b82f6'}44;padding:3px 10px;border-radius:99px;font-size:10px;font-weight:700;letter-spacing:0.05em">${typeLabels[c.type] || c.type.toUpperCase()}</span>
            <span style="font-family:Lexend;font-weight:800;font-size:18px;color:#fbbf24">₹${(c.prize/100000).toFixed(0)}L+</span>
          </div>
          <span style="font-size:13px;font-weight:600;color:white">${c.entry === 0 ? '<span style="color:#22c55e">FREE</span>' : '₹' + c.entry}</span>
        </div>
        <p style="font-size:13px;color:var(--color-outline);margin-top:4px">${c.name}</p>
      </div>
      <div class="contest-card-body">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--color-outline);margin-bottom:6px">
          <span>${c.winnerPercent}% will win</span>
          <span><span style="color:#93c5fd">${c.filledSlots.toLocaleString()}</span> / ${c.totalSlots.toLocaleString()} spots</span>
        </div>
        <div class="progress-bar"><div class="progress-fill progress-blue" style="width:${fillPct}%"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
          <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--color-outline)">
            <span class="material-symbols-outlined icon-xs">group</span>
            <span>Max ${c.multipleTeams} teams</span>
          </div>
          <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--color-outline)">
            <span class="material-symbols-outlined icon-xs">emoji_events</span>
            <span>Top prize: ₹${(c.topPrize/100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,',')}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Contest Join Modal -->
    <div class="modal-overlay" id="modal-contest-${c.id}">
      <div class="modal">
        <div class="modal-handle"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <h3 style="font-family:Lexend;font-weight:800;font-size:20px">${c.name}</h3>
          <button onclick="closeModal('modal-contest-${c.id}')" style="background:rgba(255,255,255,0.08);border:none;color:white;width:32px;height:32px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center"><span class="material-symbols-outlined icon-sm">close</span></button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
          ${[['Prize Pool','₹'+c.prize.toLocaleString()],['Entry Fee',c.entry===0?'FREE':'₹'+c.entry],['Total Spots',c.totalSlots.toLocaleString()],['Winners',Math.ceil(c.totalSlots*c.winnerPercent/100)]].map(([l,v])=>`
            <div style="background:rgba(255,255,255,0.04);border-radius:12px;padding:12px;text-align:center">
              <p class="text-label text-muted mb-1">${l}</p>
              <p style="font-family:Lexend;font-weight:700;font-size:16px;color:white">${v}</p>
            </div>
          `).join('')}
        </div>
        <div style="background:rgba(37,99,235,0.1);border:1px solid rgba(37,99,235,0.2);border-radius:12px;padding:12px;margin-bottom:20px;display:flex;justify-content:space-between">
          <span style="font-size:13px;color:var(--color-on-surface-variant)">Your Balance</span>
          <span style="font-family:Lexend;font-weight:700;color:#93c5fd">${formatCurrency(getTotalBalance())}</span>
        </div>
        <div style="display:flex;gap:10px">
          <button class="btn btn-ghost" style="flex:1" onclick="closeModal('modal-contest-${c.id}')">Cancel</button>
          <button class="btn btn-primary" style="flex:2" onclick="handleJoinContest('${c.id}','${match.id}',${c.entry});closeModal('modal-contest-${c.id}')">
            ${c.entry === 0 ? 'Join FREE' : 'Pay ₹'+c.entry+' & Join'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPredictionPanel(match, pred) {
  return `
    <div style="background:rgba(30,31,39,0.6);border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:20px;margin-bottom:16px">
      <h3 style="font-family:Lexend;font-weight:800;text-align:center;margin-bottom:6px">Who Will Win?</h3>
      <p style="text-align:center;font-size:13px;color:var(--color-outline);margin-bottom:20px">Pick the winner and multiply your money</p>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
        ${[
          { ...pred.team1, emoji: match.team1.emoji, fullName: match.team1.name },
          { ...pred.team2, emoji: match.team2.emoji, fullName: match.team2.name }
        ].map((t,i) => `
          <button id="pred-btn-${i}" onclick="selectPrediction(${i}, '${t.name}', ${t.multiplier})"
            style="padding:20px 12px;border-radius:16px;border:2px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.04);cursor:pointer;transition:all 0.2s;text-align:center;color:white">
            <div style="font-size:32px;margin-bottom:8px">${t.emoji}</div>
            <p style="font-family:Lexend;font-weight:800;font-size:18px">${t.name}</p>
            <p style="font-size:12px;color:var(--color-outline);margin-top:4px">${t.fullName}</p>
            <div class="multiplier-badge" style="margin:10px auto 0;display:inline-flex">${formatOdds(t.multiplier)}</div>
          </button>
        `).join('')}
      </div>

      <!-- Amount selector -->
      <div id="pred-amount-section" class="hidden">
        <div style="background:rgba(255,255,255,0.04);border-radius:14px;padding:16px;margin-bottom:16px">
          <p class="text-label text-muted mb-2">Prediction Amount</p>
          <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
            ${[100,200,500,1000,2000].map(a=>`
              <button onclick="setPredAmount(${a})" style="padding:6px 14px;border-radius:99px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:white;cursor:pointer;font-size:13px;font-weight:600">₹${a}</button>
            `).join('')}
          </div>
          <div class="input-group">
            <span class="input-icon material-symbols-outlined icon-sm">currency_rupee</span>
            <input id="pred-amount-input" class="input input-with-icon" type="number" placeholder="Enter amount" min="10" max="10000">
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:10px">
            <span style="font-size:13px;color:var(--color-outline)">Potential Payout</span>
            <span id="pred-payout" style="font-family:Lexend;font-weight:700;color:#86efac">₹0</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-block" onclick="submitPrediction('${match.id}')">
          <span class="material-symbols-outlined icon-sm icon-filled">psychology</span>
          Confirm Prediction
        </button>
      </div>
    </div>
  `;
}

let selectedPredTeam = null, selectedPredMultiplier = 1;
window.selectPrediction = function(idx, team, mult) {
  selectedPredTeam = team; selectedPredMultiplier = mult;
  document.querySelectorAll('[id^="pred-btn-"]').forEach((b,i) => {
    b.style.borderColor = i === idx ? '#f59e0b' : 'rgba(255,255,255,0.1)';
    b.style.background = i === idx ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.04)';
  });
  const sec = document.getElementById('pred-amount-section');
  if (sec) sec.classList.remove('hidden');
};
window.setPredAmount = function(a) {
  const inp = document.getElementById('pred-amount-input');
  if (inp) { inp.value = a; updatePredPayout(); }
};
document.addEventListener('input', function(e) {
  if (e.target.id === 'pred-amount-input') updatePredPayout();
});
function updatePredPayout() {
  const inp = document.getElementById('pred-amount-input');
  const payEl = document.getElementById('pred-payout');
  if (inp && payEl) {
    const amt = parseFloat(inp.value) || 0;
    payEl.textContent = formatCurrency((amt * selectedPredMultiplier).toFixed(0));
  }
}
window.submitPrediction = function(matchId) {
  const inp = document.getElementById('pred-amount-input');
  const amount = parseFloat(inp?.value) || 0;
  if (!selectedPredTeam) return showToast('Please select a team', 'error');
  if (amount < 10) return showToast('Minimum prediction amount is ₹10', 'error');
  const result = makePrediction(matchId, selectedPredTeam, amount, selectedPredMultiplier);
  if (result.success) {
    showToast(`Predicted ${selectedPredTeam}! Potential payout: ${formatCurrency(result.potentialPayout)}`, 'success');
    navigateTo('my-predictions');
  } else {
    showToast(result.error, 'error');
  }
};

window.handleJoinContest = function(contestId, matchId, entry) {
  if (!isLoggedIn()) return navigateTo('login');
  const match = MATCHES.find(m => m.id === matchId);
  const result = joinContest(contestId, matchId, 'MyTeam', entry);
  if (result.success) {
    showToast(`Joined contest! Good luck! 🏏`, 'success');
    if (entry > 0) navigateTo('fantasy-builder', { matchId });
  } else {
    showToast(result.error, 'error');
    if (result.error.includes('balance')) navigateTo('add-money');
  }
};

function renderLiveMatch(params) {
  const el = document.getElementById('live-match-content');
  if (!el || !appState.activeMatch) return;
  const match = appState.activeMatch;

  el.innerHTML = `
    <div class="glass-card rounded-2xl p-5 mb-4 relative overflow-hidden" style="background:linear-gradient(135deg,rgba(30,50,100,0.5),rgba(15,15,25,0.8))">
      <div style="position:absolute;top:12px;right:12px;display:flex;align-items:center;gap:6px;background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.3);padding:4px 10px;border-radius:99px">
        <span class="live-pulse" style="width:7px;height:7px;border-radius:50%;background:#ef4444;display:inline-block"></span>
        <span style="font-size:10px;font-weight:700;color:#f87171">LIVE</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-around;padding:8px 0 16px">
        <div style="text-align:center">
          <div style="font-size:40px;margin-bottom:6px">${match.team1.emoji}</div>
          <p style="font-family:Lexend;font-weight:800;font-size:22px">${match.team1.short}</p>
          <p id="live-score-display" style="font-family:Lexend;font-size:32px;font-weight:900;color:white;margin-top:4px">${match.score1 || '0/0'}</p>
          <p style="font-size:11px;color:var(--color-outline)">${match.overs1 ? match.overs1 + ' Overs' : ''}</p>
        </div>
        <div style="text-align:center">
          <p style="font-size:13px;font-weight:700;color:var(--color-outline)">VS</p>
        </div>
        <div style="text-align:center">
          <div style="font-size:40px;margin-bottom:6px">${match.team2.emoji}</div>
          <p style="font-family:Lexend;font-weight:800;font-size:22px">${match.team2.short}</p>
          <p style="font-family:Lexend;font-size:32px;font-weight:900;color:white;margin-top:4px">${match.score2 || 'Yet to bat'}</p>
          <p style="font-size:11px;color:var(--color-outline)">${match.overs2 ? match.overs2 + ' Overs' : ''}</p>
        </div>
      </div>
      <!-- Win probability bar -->
      <div style="margin-top:8px">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--color-outline);margin-bottom:4px">
          <span>${match.team1.short} ${match.winProbability.team1}%</span>
          <span>Win Probability</span>
          <span>${match.team2.short} ${match.winProbability.team2}%</span>
        </div>
        <div style="height:8px;border-radius:99px;overflow:hidden;display:flex">
          <div style="width:${match.winProbability.team1}%;background:linear-gradient(90deg,#2563eb,#60a5fa);transition:width 1s"></div>
          <div style="flex:1;background:linear-gradient(90deg,#d97706,#fbbf24)"></div>
        </div>
      </div>
    </div>

    <!-- Scorecard Details -->
    ${match.bat ? `
    <div class="glass-card rounded-2xl p-4 mb-4">
      <p class="text-label text-muted mb-3">Current Innings</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div style="background:rgba(37,99,235,0.08);border:1px solid rgba(37,99,235,0.15);border-radius:12px;padding:12px">
          <div style="display:flex;align-items:center;gap-4px;margin-bottom:6px">
            <span class="material-symbols-outlined icon-sm" style="color:#60a5fa">sports_cricket</span>
            <span style="font-size:11px;font-weight:700;color:#60a5fa;text-transform:uppercase;margin-left:4px">Batting</span>
          </div>
          <p style="font-weight:700">${match.bat}</p>
          <p style="font-family:Lexend;font-size:18px;font-weight:800;color:white">${match.batScore}</p>
        </div>
        <div style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.15);border-radius:12px;padding:12px">
          <div style="display:flex;align-items:center;gap-4px;margin-bottom:6px">
            <span class="material-symbols-outlined icon-sm" style="color:#f87171">sports_baseball</span>
            <span style="font-size:11px;font-weight:700;color:#f87171;text-transform:uppercase;margin-left:4px">Bowling</span>
          </div>
          <p style="font-weight:700">${match.bowl}</p>
          <p style="font-family:Lexend;font-size:18px;font-weight:800;color:white">${match.bowlScore}</p>
        </div>
      </div>
    </div>` : ''}

    <!-- My Live Points -->
    <div class="glass-card rounded-2xl p-4 mb-4" style="border-left:3px solid #2563eb">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <p class="text-label text-muted mb-1">My Live Points</p>
          <p style="font-family:Lexend;font-size:36px;font-weight:900;color:white">742.5</p>
          <p style="font-size:12px;color:#86efac">+12.0 in last ball</p>
        </div>
        <div style="text-align:right">
          <p class="text-label text-muted mb-1">Global Rank</p>
          <p style="font-family:Lexend;font-size:24px;font-weight:800;color:#fbbf24">#1,402</p>
          <p style="font-size:11px;color:var(--color-outline)">of 5,000</p>
        </div>
      </div>
      <div class="progress-bar mt-3"><div class="progress-fill progress-blue" style="width:72%"></div></div>
      <p style="font-size:10px;color:var(--color-outline);margin-top:4px">Top 28% • Prize Zone</p>
    </div>

    <!-- Top Players -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div style="padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.03)">
        <p class="text-label text-muted">Top Performers</p>
      </div>
      ${(PLAYERS[match.id] || []).slice(0,6).map((p,i) => `
        <div style="display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.04)">
          <span style="font-size:13px;font-weight:700;color:var(--color-outline);width:24px">${i+1}</span>
          <div style="flex:1">
            <p style="font-weight:600">${p.name}</p>
            <p style="font-size:11px;color:var(--color-outline)">${p.team} • ${getRoleLabel(p.role)}</p>
          </div>
          <p style="font-family:Lexend;font-weight:700;font-size:16px;color:${i<3?'#fbbf24':'white'}">${Math.floor(Math.random()*80+20)}</p>
        </div>
      `).join('')}
    </div>
  `;
  startLiveUpdates();
}

function renderLeaderboard() {
  const el = document.getElementById('leaderboard-content');
  if (!el) return;

  el.innerHTML = `
    <!-- User Rank Banner -->
    <div class="glass-card rounded-2xl p-5 mb-5" style="background:linear-gradient(135deg,rgba(37,99,235,0.3),rgba(29,78,216,0.1));border:1px solid rgba(37,99,235,0.3)">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <p class="text-label text-muted mb-1">Your Global Rank</p>
          <p style="font-family:Lexend;font-size:40px;font-weight:900;color:white">#10</p>
          <p style="font-size:13px;color:#93c5fd">Top 10 — Excellent! 🔥</p>
        </div>
        <div style="text-align:right">
          <p class="text-label text-muted mb-1">Points</p>
          <p style="font-family:Lexend;font-size:28px;font-weight:800;color:#fbbf24">795</p>
          <p style="font-size:12px;color:#86efac">Prize: ₹2,500</p>
        </div>
      </div>
    </div>

    <!-- Podium -->
    <div style="display:flex;align-items:flex-end;justify-content:center;gap:8px;margin-bottom:24px">
      ${[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((u, i) => {
        const height = i === 1 ? 120 : i === 0 ? 90 : 75;
        const rankNum = i === 1 ? 1 : i === 0 ? 2 : 3;
        const color = rankNum === 1 ? '#f59e0b' : rankNum === 2 ? '#94a3b8' : '#b45309';
        return `
          <div style="flex:1;text-align:center">
            <div style="width:44px;height:44px;border-radius:50%;background:${color}22;border:2px solid ${color};display:flex;align-items:center;justify-content:center;font-size:18px;margin:0 auto 6px">${rankNum===1?'🥇':rankNum===2?'🥈':'🥉'}</div>
            <p style="font-size:11px;font-weight:700;margin-bottom:4px">${u.name.split(' ')[0]}</p>
            <div style="background:${color}22;border:1px solid ${color}44;border-radius:8px 8px 0 0;height:${height}px;display:flex;align-items:flex-start;justify-content:center;padding-top:8px">
              <span style="font-family:Lexend;font-weight:800;font-size:14px;color:${color}">${rankNum}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Full Leaderboard -->
    <div class="glass-card rounded-2xl overflow-hidden">
      <div style="padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.03);display:flex;justify-content:space-between">
        <span class="text-label text-muted">Player</span>
        <span class="text-label text-muted">Points / Prize</span>
      </div>
      ${LEADERBOARD.map(u => `
        <div style="display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.04);${u.isUser?'background:rgba(37,99,235,0.08);border-left:3px solid #2563eb':''}">
          <span style="font-family:Lexend;font-weight:800;font-size:16px;width:32px;color:${u.rank<=3?'#f59e0b':'var(--color-outline)'}">${u.rank <= 3 ? ['🥇','🥈','🥉'][u.rank-1] : '#'+u.rank}</span>
          <div style="flex:1">
            <p style="font-weight:700">${u.name} ${u.isUser ? '<span style="font-size:10px;color:#60a5fa">(You)</span>' : ''}</p>
            <p style="font-size:11px;color:var(--color-outline)">${u.team}</p>
          </div>
          <div style="text-align:right">
            <p style="font-family:Lexend;font-weight:700;font-size:15px">${u.points}</p>
            <p style="font-size:12px;color:#86efac">${u.prize}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderWallet() {
  const el = document.getElementById('wallet-content');
  if (!el) return;

  el.innerHTML = `
    <!-- Balance card -->
    <div style="background:linear-gradient(135deg,#1d4ed8,#2563eb);border-radius:24px;padding:24px;margin-bottom:20px;position:relative;overflow:hidden">
      <div style="position:absolute;top:-30px;right:-30px;width:160px;height:160px;background:rgba(255,255,255,0.05);border-radius:50%"></div>
      <div style="position:absolute;bottom:-50px;left:-20px;width:120px;height:120px;background:rgba(255,255,255,0.04);border-radius:50%"></div>
      <p style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:rgba(255,255,255,0.7);margin-bottom:8px">Total Balance</p>
      <p style="font-family:Lexend;font-size:42px;font-weight:900;color:white;letter-spacing:-0.02em">${formatCurrency(getTotalBalance())}</p>
      <div style="display:flex;gap:20px;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.15)">
        <div><p style="font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:rgba(255,255,255,0.6)">Cash</p><p style="font-family:Lexend;font-weight:700;font-size:16px;color:white">${formatCurrency(appState.wallet.balance)}</p></div>
        <div><p style="font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:rgba(255,255,255,0.6)">Bonus</p><p style="font-family:Lexend;font-weight:700;font-size:16px;color:#fde68a">${formatCurrency(appState.wallet.bonus)}</p></div>
        <div><p style="font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:rgba(255,255,255,0.6)">Winnings</p><p style="font-family:Lexend;font-weight:700;font-size:16px;color:#86efac">${formatCurrency(appState.wallet.winnings)}</p></div>
      </div>
    </div>

    <!-- Actions -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
      <button class="btn btn-primary btn-lg" onclick="navigateTo('add-money')" style="border-radius:16px;flex-direction:column;gap:6px;padding:20px">
        <span class="material-symbols-outlined icon-filled">add_circle</span>
        <span>Add Money</span>
      </button>
      <button class="btn btn-ghost btn-lg" onclick="navigateTo('withdraw')" style="border-radius:16px;flex-direction:column;gap:6px;padding:20px">
        <span class="material-symbols-outlined icon-filled">arrow_upward</span>
        <span>Withdraw</span>
      </button>
    </div>

    <!-- Transactions -->
    <div class="section-header"><span class="section-title">Recent Transactions</span></div>
    <div class="glass-card rounded-2xl overflow-hidden">
      ${TRANSACTIONS.map(t => {
        const isCredit = t.amount > 0;
        const icons = { contest_win:'emoji_events', contest_join:'sports_cricket', deposit:'add_circle', withdrawal:'arrow_upward', bonus:'card_giftcard', prediction:'psychology' };
        const colors = { contest_win:'#22c55e', contest_join:'#3b82f6', deposit:'#22c55e', withdrawal:'#f59e0b', bonus:'#a855f7', prediction:'#3b82f6' };
        return `
          <div class="tx-item" style="padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.05)">
            <div class="tx-icon" style="background:${colors[t.type]}15;border:1px solid ${colors[t.type]}30">
              <span class="material-symbols-outlined icon-sm icon-filled" style="color:${colors[t.type]}">${icons[t.type]||'receipt'}</span>
            </div>
            <div style="flex:1">
              <p style="font-weight:600;font-size:14px">${t.desc}</p>
              <p style="font-size:11px;color:var(--color-outline)">${t.date} • <span class="${t.status==='pending'?'text-warning':'text-success'}">${t.status}</span></p>
            </div>
            <p style="font-family:Lexend;font-weight:700;font-size:16px;color:${isCredit?'#86efac':'#fca5a5'}">${isCredit?'+':''}${formatCurrency(Math.abs(t.amount))}</p>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderNotifications() {
  const el = document.getElementById('notifications-content');
  if (!el) return;
  appState.notifications = 0;
  document.querySelectorAll('.notif-count').forEach(n => n.textContent = '');

  el.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:8px">
      ${NOTIFICATIONS_DATA.map(n => {
        const colors = { win:'#22c55e', match:'#3b82f6', promo:'#f59e0b', result:'#8b5cf6', referral:'#ec4899' };
        return `
          <div style="background:${n.read?'rgba(30,31,39,0.4)':'rgba(37,99,235,0.08)'};border:1px solid ${n.read?'rgba(255,255,255,0.06)':'rgba(37,99,235,0.2)'};border-radius:16px;padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
            <div style="width:36px;height:36px;border-radius:12px;background:${colors[n.type]}15;border:1px solid ${colors[n.type]}30;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:18px">
              ${n.title.split(' ')[0]}
            </div>
            <div style="flex:1">
              <p style="font-weight:700;font-size:14px">${n.title}</p>
              <p style="font-size:13px;color:var(--color-on-surface-variant);margin-top:2px;line-height:1.4">${n.body}</p>
              <p style="font-size:11px;color:var(--color-outline);margin-top:6px">${n.time}</p>
            </div>
            ${!n.read ? `<span style="width:8px;height:8px;border-radius:50%;background:#3b82f6;flex-shrink:0;margin-top:4px"></span>` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderMyContests() {
  const el = document.getElementById('my-contests-content');
  if (!el) return;

  el.innerHTML = `
    <div class="tabs mb-4">
      <div class="tab active" onclick="filterMyContests('all', this)">All</div>
      <div class="tab" onclick="filterMyContests('live', this)">Live</div>
      <div class="tab" onclick="filterMyContests('upcoming', this)">Upcoming</div>
      <div class="tab" onclick="filterMyContests('completed', this)">Completed</div>
    </div>
    <div id="my-contests-list" style="display:flex;flex-direction:column;gap:12px">
      ${MY_CONTESTS_DATA.map(renderMyContestCard).join('')}
    </div>
  `;
}
window.filterMyContests = function(filter, btn) {
  document.querySelectorAll('.tabs .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const filtered = filter === 'all' ? MY_CONTESTS_DATA : MY_CONTESTS_DATA.filter(c => c.matchStatus === filter);
  document.getElementById('my-contests-list').innerHTML = filtered.length ? filtered.map(renderMyContestCard).join('') : '<p style="text-align:center;padding:40px;color:var(--color-outline)">No contests found</p>';
};

function renderMyContestCard(c) {
  return `
    <div style="background:rgba(30,31,39,0.6);border:1px solid rgba(255,255,255,0.07);border-radius:18px;overflow:hidden">
      <div style="padding:14px 16px;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center">
        <div>
          <span class="chip chip-${c.league.toLowerCase()}" style="margin-bottom:4px">${c.league}</span>
          <p style="font-weight:700;margin-top:4px">${c.matchName}</p>
        </div>
        <span class="chip chip-${c.matchStatus}">${c.matchStatus.toUpperCase()}</span>
      </div>
      <div style="padding:14px 16px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <p style="font-size:12px;color:var(--color-outline)">${c.contestName}</p>
            <p style="font-weight:600;margin-top:2px">${c.teamName}</p>
          </div>
          <div style="text-align:right">
            ${c.matchStatus === 'live' ? `<p class="text-label text-muted">Points</p><p style="font-family:Lexend;font-size:24px;font-weight:900;color:#60a5fa">${c.points}</p><p style="font-size:11px;color:var(--color-outline)">Rank #${c.rank} of ${c.totalTeams.toLocaleString()}</p>` :
              c.matchStatus === 'completed' && c.prize > 0 ? `<p class="text-label text-muted">Prize Won</p><p style="font-family:Lexend;font-size:22px;font-weight:900;color:#86efac">${formatCurrency(c.prize)}</p><p style="font-size:11px;color:var(--color-outline)">Rank #${c.rank}</p>` :
              c.matchStatus === 'completed' ? `<p class="text-label text-muted">Final Rank</p><p style="font-family:Lexend;font-size:22px;font-weight:800;color:#94a3b8">#${c.rank}</p>` :
              `<p class="text-label text-muted">Entry</p><p style="font-family:Lexend;font-size:18px;font-weight:800;color:#fbbf24">${c.entry===0?'FREE':'₹'+c.entry}</p>`}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderMyPredictions() {
  const el = document.getElementById('my-predictions-content');
  if (!el) return;

  el.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:12px">
      ${MY_PREDICTIONS_DATA.map(p => `
        <div style="background:rgba(30,31,39,0.6);border:1px solid ${p.status==='won'?'rgba(34,197,94,0.3)':p.status==='lost'?'rgba(239,68,68,0.2)':'rgba(255,255,255,0.07)'};border-radius:18px;padding:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div>
              <span class="chip chip-${p.league.toLowerCase()}">${p.league}</span>
              <p style="font-weight:700;margin-top:4px">${p.matchName}</p>
            </div>
            <span class="chip chip-${p.status}">${p.status.toUpperCase()}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <p style="font-size:12px;color:var(--color-outline)">Predicted</p>
              <p style="font-family:Lexend;font-weight:800;font-size:18px;color:white">${p.prediction}</p>
              <div class="multiplier-badge" style="margin-top:6px">${formatOdds(p.multiplier)}</div>
            </div>
            <div style="text-align:center">
              <p style="font-size:12px;color:var(--color-outline)">Invested</p>
              <p style="font-family:Lexend;font-weight:700;font-size:16px">${formatCurrency(p.amount)}</p>
            </div>
            <div style="text-align:right">
              <p style="font-size:12px;color:var(--color-outline)">${p.status==='won'?'Won':'Potential'}</p>
              <p style="font-family:Lexend;font-weight:800;font-size:18px;color:${p.status==='won'?'#86efac':p.status==='lost'?'#fca5a5':'#fbbf24'}">${formatCurrency(p.status==='won'?p.payout:Math.round(p.amount*p.multiplier))}</p>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderProfile() {
  const el = document.getElementById('profile-content');
  if (!el) return;
  const user = appState.currentUser || { name: 'Demo User', email: 'demo@cricelite.com', level: 'Gold', totalWinnings: 18500, totalContests: 87, xp: 4200, joinDate: '2024-01-15', referralCode: 'DEMO500' };
  const xpPct = Math.min((user.xp / 5000) * 100, 100);

  el.innerHTML = `
    <!-- Profile Header -->
    <div style="text-align:center;padding:20px 0">
      <div style="width:88px;height:88px;border-radius:50%;background:linear-gradient(135deg,#1d4ed8,#7c3aed);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;font-family:Lexend;font-size:32px;font-weight:900;color:white;border:3px solid rgba(37,99,235,0.5);box-shadow:0 0 30px rgba(37,99,235,0.3)">
        ${user.name.charAt(0).toUpperCase()}
      </div>
      <p style="font-family:Lexend;font-size:22px;font-weight:800">${user.name}</p>
      <p style="font-size:13px;color:var(--color-outline)">${user.email}</p>
      <div style="display:inline-flex;align-items:center;gap:6px;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.3);padding:4px 14px;border-radius:99px;margin-top:8px">
        <span class="material-symbols-outlined icon-xs icon-filled" style="color:#fbbf24">workspace_premium</span>
        <span style="font-size:12px;font-weight:700;color:#fbbf24">${user.level} Member</span>
      </div>
    </div>

    <!-- XP bar -->
    <div class="glass-card rounded-2xl p-4 mb-4">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px">
        <span style="font-size:13px;font-weight:600">XP Progress</span>
        <span style="font-size:13px;color:var(--color-outline)">${user.xp} / 5000</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${xpPct}%;background:linear-gradient(90deg,#7c3aed,#a855f7)"></div></div>
      <p style="font-size:11px;color:var(--color-outline);margin-top:6px">${5000-user.xp} XP to Platinum</p>
    </div>

    <!-- Stats grid -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
      ${[
        {label:'Total Winnings',value:formatCurrency(user.totalWinnings),color:'#86efac',icon:'emoji_events'},
        {label:'Contests Played',value:user.totalContests,color:'#93c5fd',icon:'sports_cricket'},
        {label:'Win Rate',value:'34%',color:'#fbbf24',icon:'trending_up'},
        {label:'Member Since',value:user.joinDate,color:'#c084fc',icon:'calendar_today'}
      ].map(s=>`
        <div class="glass-card rounded-xl p-4">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
            <span class="material-symbols-outlined icon-sm icon-filled" style="color:${s.color}">${s.icon}</span>
            <span class="text-label text-muted">${s.label}</span>
          </div>
          <p style="font-family:Lexend;font-size:20px;font-weight:800;color:${s.color}">${s.value}</p>
        </div>
      `).join('')}
    </div>

    <!-- Referral -->
    <div class="glass-card rounded-2xl p-4 mb-4" style="background:linear-gradient(135deg,rgba(124,58,237,0.15),rgba(168,85,247,0.05));border:1px solid rgba(124,58,237,0.3)">
      <p style="font-weight:700;margin-bottom:4px">🎁 Invite Friends & Earn</p>
      <p style="font-size:13px;color:var(--color-outline);margin-bottom:12px">Get ₹100 for every friend who joins</p>
      <div style="display:flex;gap:8px;align-items:center">
        <div style="flex:1;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:10px 14px;font-family:Lexend;font-weight:700;font-size:16px;letter-spacing:0.1em">${user.referralCode}</div>
        <button class="btn btn-primary btn-sm" onclick="navigator.clipboard?.writeText('${user.referralCode}');showToast('Referral code copied!','success')">
          <span class="material-symbols-outlined icon-sm">content_copy</span> Copy
        </button>
      </div>
    </div>

    <!-- Menu items -->
    <div class="glass-card rounded-2xl overflow-hidden">
      ${[
        {icon:'account_circle',label:'Edit Profile',action:'showToast("Coming soon!","info")'},
        {icon:'account_balance_wallet',label:'Payment Methods',action:'showToast("Coming soon!","info")'},
        {icon:'notifications',label:'Notifications',action:'navigateTo("notifications")'},
        {icon:'security',label:'KYC Verification',action:'showToast("Coming soon!","info")'},
        {icon:'help',label:'Support Center',action:'showToast("Support chat coming soon!","info")'},
        {icon:'settings',label:'Settings',action:'showToast("Coming soon!","info")'},
        {icon:'logout',label:'Sign Out',action:'logout()',color:'#fca5a5'}
      ].map(m=>`
        <button onclick="${m.action}" style="width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px;background:transparent;border:none;border-bottom:1px solid rgba(255,255,255,0.05);color:${m.color||'var(--color-on-surface)'};cursor:pointer;text-align:left">
          <span class="material-symbols-outlined icon-sm" style="color:${m.color||'var(--color-outline)'}">${m.icon}</span>
          <span style="font-size:15px;font-weight:500;flex:1">${m.label}</span>
          <span class="material-symbols-outlined icon-sm" style="color:var(--color-outline)">chevron_right</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderRewards() {
  const el = document.getElementById('rewards-content');
  if (!el) return;

  el.innerHTML = `
    <!-- Rewards header -->
    <div class="glass-card rounded-2xl p-5 mb-5" style="background:linear-gradient(135deg,rgba(245,158,11,0.2),rgba(220,38,38,0.1));border:1px solid rgba(245,158,11,0.3);text-align:center">
      <span style="font-size:40px">🏆</span>
      <p style="font-family:Lexend;font-size:22px;font-weight:800;margin-top:8px">Rewards Center</p>
      <p style="font-size:13px;color:var(--color-outline)">Complete challenges to earn bonuses</p>
    </div>

    <!-- Challenges -->
    <div class="section-header"><span class="section-title">Active Challenges</span></div>
    <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px">
      ${REWARDS_DATA.map(r => {
        const pct = Math.min((r.progress / r.total) * 100, 100);
        return `
          <div class="glass-card rounded-2xl p-4 ${r.completed?'':''}">
            <div style="display:flex;gap:12px;align-items:flex-start">
              <div style="width:44px;height:44px;border-radius:14px;background:${r.completed?'rgba(34,197,94,0.2)':'rgba(37,99,235,0.2)'};border:1px solid ${r.completed?'rgba(34,197,94,0.4)':'rgba(37,99,235,0.3)'};display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <span class="material-symbols-outlined icon-filled" style="color:${r.completed?'#86efac':'#93c5fd'}">${r.completed?'check_circle':r.icon}</span>
              </div>
              <div style="flex:1">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <p style="font-weight:700">${r.title}</p>
                  <span style="font-size:12px;font-weight:700;color:#fbbf24">${r.reward}</span>
                </div>
                <p style="font-size:13px;color:var(--color-outline);margin-top:2px">${r.desc}</p>
                <div style="margin-top:10px">
                  <div class="progress-bar"><div class="progress-fill ${r.completed?'progress-green':'progress-blue'}" style="width:${pct}%"></div></div>
                  <div style="display:flex;justify-content:space-between;margin-top:4px">
                    <span style="font-size:11px;color:var(--color-outline)">${r.progress} / ${r.total}</span>
                    <span style="font-size:11px;color:var(--color-outline)">${Math.round(pct)}%</span>
                  </div>
                </div>
              </div>
            </div>
            ${r.completed ? `<button class="btn btn-success btn-sm btn-block" style="margin-top:12px" onclick="showToast('${r.reward} claimed!', 'success')"><span class="material-symbols-outlined icon-sm icon-filled">redeem</span> Claim Reward</button>` : ''}
          </div>
        `;
      }).join('')}
    </div>

    <!-- Daily rewards -->
    <div class="section-header"><span class="section-title">Daily Login Streak</span></div>
    <div class="glass-card rounded-2xl p-4">
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">
        ${Array.from({length:7},(_,i) => `
          <div style="text-align:center">
            <div style="width:36px;height:36px;border-radius:50%;background:${i<5?'linear-gradient(135deg,#22c55e,#16a34a)':'rgba(255,255,255,0.06)'};border:1px solid ${i<5?'rgba(34,197,94,0.4)':'rgba(255,255,255,0.1)'};display:flex;align-items:center;justify-content:center;margin:0 auto 4px">
              ${i<5?`<span class="material-symbols-outlined icon-xs icon-filled" style="color:white">check</span>`:`<span style="font-size:11px;font-weight:700;color:var(--color-outline)">${i+1}</span>`}
            </div>
            <p style="font-size:9px;color:${i<5?'#86efac':'var(--color-outline)'}">Day ${i+1}</p>
          </div>
        `).join('')}
      </div>
      <p style="text-align:center;font-size:13px;color:var(--color-outline);margin-top:12px">5 day streak! 2 more days for ₹500 bonus</p>
    </div>
  `;
}

function renderFantasyBuilder(params) {
  const el = document.getElementById('fantasy-builder-content');
  if (!el || !appState.activeMatch) return;
  const match = appState.activeMatch;
  const players = PLAYERS[match.id] || [];
  const roles = ['WK', 'BAT', 'ALL', 'BOWL'];

  el.innerHTML = `
    <!-- Team info bar -->
    <div style="background:rgba(30,31,39,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;gap:16px">
        ${[['WK','1-4'],['BAT','3-6'],['ALL','1-4'],['BOWL','3-6']].map(([r,range])=>`
          <div style="text-align:center"><p style="font-size:10px;font-weight:700;color:${getRoleColor(r)}">${r}</p><p style="font-size:13px;font-weight:700">${range}</p></div>
        `).join('')}
      </div>
      <div style="text-align:right">
        <p style="font-size:11px;color:var(--color-outline)">Selected</p>
        <p id="player-count" style="font-family:Lexend;font-size:22px;font-weight:900;color:${appState.selectedPlayers.length===11?'#86efac':'white'}">${appState.selectedPlayers.length}/11</p>
      </div>
    </div>

    <!-- Credits -->
    <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:12px;padding:10px 14px;margin-bottom:16px">
      <span style="font-size:13px;font-weight:600">Credits Remaining</span>
      <span id="credits-remaining" style="font-family:Lexend;font-size:18px;font-weight:800;color:#fbbf24">100.0</span>
    </div>

    <!-- Role filter -->
    <div style="display:flex;gap:8px;margin-bottom:16px;overflow-x:auto;padding-bottom:4px">
      ${['All','WK','BAT','ALL','BOWL'].map((r,i)=>`
        <button onclick="filterPlayers('${r}', this)" style="padding:7px 16px;border-radius:99px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;border:1px solid ${i===0?'rgba(37,99,235,0.5)':'rgba(255,255,255,0.1)'};background:${i===0?'rgba(37,99,235,0.2)':'rgba(255,255,255,0.04)'};color:${i===0?'#93c5fd':'var(--color-outline)'};transition:all 0.2s" data-role="${r}">${r}</button>
      `).join('')}
    </div>

    <!-- Players list -->
    <div id="players-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${players.map(p => renderPlayerCard(p)).join('')}
    </div>

    <!-- Bottom action -->
    <div style="position:fixed;bottom:0;left:0;width:100%;background:rgba(12,14,22,0.95);backdrop-filter:blur(20px);border-top:1px solid rgba(255,255,255,0.1);padding:12px 20px 32px;display:flex;gap:10px;z-index:60">
      <div style="flex:1">
        <p style="font-size:11px;color:var(--color-outline)">Selected: <span id="selected-count">${appState.selectedPlayers.length}</span>/11</p>
        <p style="font-size:11px;color:var(--color-outline)">Credits: <span id="selected-credits">0.0</span>/100</p>
      </div>
      <button class="btn btn-primary" onclick="proceedToCaptain()" ${appState.selectedPlayers.length!==11?'disabled style="opacity:0.4"':''} id="next-btn">
        Next: Pick C/VC
      </button>
    </div>
  `;
  updatePlayerStats();
}

function renderPlayerCard(p) {
  const isSelected = appState.selectedPlayers.includes(p.id);
  const isCap = appState.captain === p.id;
  const isVC = appState.viceCaptain === p.id;
  return `
    <div class="player-card ${isSelected?'selected':''} ${isCap?'captain':''} ${isVC?'vice-captain':''}" id="pc-${p.id}" onclick="togglePlayer('${p.id}')">
      ${isCap ? `<div style="position:absolute;top:-1px;right:-1px;background:#f59e0b;color:#422006;font-size:8px;font-weight:900;padding:2px 6px;border-radius:0 8px 0 8px">C</div>` : ''}
      ${isVC ? `<div style="position:absolute;top:-1px;right:-1px;background:#a855f7;color:white;font-size:8px;font-weight:900;padding:2px 6px;border-radius:0 8px 0 8px">VC</div>` : ''}
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
        <div style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.07);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px">${p.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
        <div>
          <p style="font-size:12px;font-weight:700;line-height:1.2">${p.name.split(' ').pop()}</p>
          <p style="font-size:10px;color:${getRoleColor(p.role)};font-weight:700">${p.role}</p>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:10px;color:var(--color-outline)">${p.team}</span>
        <span style="font-size:11px;font-weight:700;color:#fbbf24">${p.credits} cr</span>
      </div>
      <p style="font-size:10px;color:var(--color-outline);margin-top:4px">${p.selected}% picked</p>
    </div>
  `;
}

window.filterPlayers = function(role, btn) {
  document.querySelectorAll('[data-role]').forEach(b => {
    b.style.background='rgba(255,255,255,0.04)'; b.style.borderColor='rgba(255,255,255,0.1)'; b.style.color='var(--color-outline)';
  });
  btn.style.background='rgba(37,99,235,0.2)'; btn.style.borderColor='rgba(37,99,235,0.5)'; btn.style.color='#93c5fd';
  const match = appState.activeMatch;
  const players = role === 'All' ? (PLAYERS[match.id] || []) : (PLAYERS[match.id] || []).filter(p => p.role === role);
  const grid = document.getElementById('players-grid');
  if (grid) grid.innerHTML = players.map(renderPlayerCard).join('');
};

window.togglePlayer = function(playerId) {
  const idx = appState.selectedPlayers.indexOf(playerId);
  if (idx === -1) {
    if (appState.selectedPlayers.length >= 11) return showToast('Max 11 players allowed', 'error');
    appState.selectedPlayers.push(playerId);
  } else {
    appState.selectedPlayers.splice(idx, 1);
    if (appState.captain === playerId) appState.captain = null;
    if (appState.viceCaptain === playerId) appState.viceCaptain = null;
  }
  const card = document.getElementById('pc-' + playerId);
  if (card) {
    const p = (PLAYERS[appState.activeMatch?.id] || []).find(pl => pl.id === playerId);
    if (p) card.outerHTML = renderPlayerCard(p);
    document.getElementById('pc-' + playerId)?.addEventListener('click', () => togglePlayer(playerId));
    // Re-attach click  
    document.querySelectorAll('.player-card').forEach(c => {
      const pid = c.id.replace('pc-','');
      c.onclick = () => togglePlayer(pid);
    });
  }
  updatePlayerStats();
};

function updatePlayerStats() {
  const match = appState.activeMatch;
  const allPlayers = PLAYERS[match?.id] || [];
  const selectedPlayerObjs = allPlayers.filter(p => appState.selectedPlayers.includes(p.id));
  const totalCredits = selectedPlayerObjs.reduce((sum, p) => sum + p.credits, 0);
  const remaining = (100 - totalCredits).toFixed(1);

  const countEl = document.getElementById('player-count');
  const credEl = document.getElementById('credits-remaining');
  const selCount = document.getElementById('selected-count');
  const selCred = document.getElementById('selected-credits');
  const nextBtn = document.getElementById('next-btn');

  if (countEl) { countEl.textContent = appState.selectedPlayers.length + '/11'; countEl.style.color = appState.selectedPlayers.length === 11 ? '#86efac' : 'white'; }
  if (credEl) { credEl.textContent = remaining; credEl.style.color = parseFloat(remaining) < 20 ? '#f87171' : '#fbbf24'; }
  if (selCount) selCount.textContent = appState.selectedPlayers.length;
  if (selCred) selCred.textContent = totalCredits.toFixed(1);
  if (nextBtn) { nextBtn.disabled = appState.selectedPlayers.length !== 11; nextBtn.style.opacity = appState.selectedPlayers.length !== 11 ? '0.4' : '1'; }
}

window.proceedToCaptain = function() {
  if (appState.selectedPlayers.length !== 11) return showToast('Please select 11 players', 'error');
  navigateTo('captain-select');
};

function renderCaptainSelect(params) {
  const el = document.getElementById('captain-select-content');
  if (!el || !appState.activeMatch) return;
  const match = appState.activeMatch;
  const selectedPlayerObjs = (PLAYERS[match.id] || []).filter(p => appState.selectedPlayers.includes(p.id));

  el.innerHTML = `
    <div class="glass-card rounded-2xl p-4 mb-4" style="background:linear-gradient(135deg,rgba(245,158,11,0.1),rgba(168,85,247,0.1));border:1px solid rgba(245,158,11,0.2)">
      <p style="font-weight:700;margin-bottom:4px">🏆 Pick Captain & Vice Captain</p>
      <p style="font-size:13px;color:var(--color-outline)">Captain gets 2x points • Vice Captain gets 1.5x points</p>
    </div>
    <div id="captain-grid" style="display:flex;flex-direction:column;gap:8px">
      ${selectedPlayerObjs.map(p => renderCaptainRow(p)).join('')}
    </div>
    <div style="position:fixed;bottom:0;left:0;width:100%;background:rgba(12,14,22,0.95);backdrop-filter:blur(20px);border-top:1px solid rgba(255,255,255,0.1);padding:12px 20px 32px;z-index:60">
      <div style="display:flex;justify-content:space-between;margin-bottom:10px">
        <div><span class="text-label text-muted">Captain </span><span id="cap-name" style="font-weight:700">${appState.captain ? (PLAYERS[match.id]||[]).find(p=>p.id===appState.captain)?.name || 'None' : 'Not selected'}</span></div>
        <div><span class="text-label text-muted">VC </span><span id="vc-name" style="font-weight:700">${appState.viceCaptain ? (PLAYERS[match.id]||[]).find(p=>p.id===appState.viceCaptain)?.name || 'None' : 'Not selected'}</span></div>
      </div>
      <button class="btn btn-primary btn-block" onclick="proceedToPreview()" ${!appState.captain||!appState.viceCaptain?'disabled style="opacity:0.4"':''} id="preview-btn">Preview Team</button>
    </div>
  `;
}

function renderCaptainRow(p) {
  const isCap = appState.captain === p.id;
  const isVC = appState.viceCaptain === p.id;
  return `
    <div style="background:rgba(30,31,39,0.6);border:1px solid ${isCap?'rgba(245,158,11,0.4)':isVC?'rgba(168,85,247,0.4)':'rgba(255,255,255,0.07)'};border-radius:14px;padding:12px 16px;display:flex;align-items:center;gap:12px" id="crow-${p.id}">
      <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.07);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px">${p.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
      <div style="flex:1">
        <p style="font-weight:700">${p.name}</p>
        <p style="font-size:12px;color:${getRoleColor(p.role)}">${p.role} • ${p.team}</p>
      </div>
      <div style="display:flex;gap:8px">
        <button onclick="setCaptain('${p.id}', 'c')" style="width:36px;height:36px;border-radius:50%;border:2px solid ${isCap?'#f59e0b':'rgba(255,255,255,0.1)'};background:${isCap?'rgba(245,158,11,0.2)':'transparent'};color:${isCap?'#fbbf24':'var(--color-outline)'};font-weight:900;font-size:13px;cursor:pointer;transition:all 0.2s">C</button>
        <button onclick="setCaptain('${p.id}', 'vc')" style="width:36px;height:36px;border-radius:50%;border:2px solid ${isVC?'#a855f7':'rgba(255,255,255,0.1)'};background:${isVC?'rgba(168,85,247,0.2)':'transparent'};color:${isVC?'#c084fc':'var(--color-outline)'};font-weight:900;font-size:11px;cursor:pointer;transition:all 0.2s">VC</button>
      </div>
    </div>
  `;
}

window.setCaptain = function(playerId, type) {
  const match = appState.activeMatch;
  if (type === 'c') {
    if (appState.viceCaptain === playerId) return showToast('Already VC', 'error');
    appState.captain = playerId;
  } else {
    if (appState.captain === playerId) return showToast('Already C', 'error');
    appState.viceCaptain = playerId;
  }
  const selectedPlayerObjs = (PLAYERS[match.id] || []).filter(p => appState.selectedPlayers.includes(p.id));
  const grid = document.getElementById('captain-grid');
  if (grid) grid.innerHTML = selectedPlayerObjs.map(renderCaptainRow).join('');
  const capName = document.getElementById('cap-name');
  const vcName = document.getElementById('vc-name');
  if (capName) capName.textContent = appState.captain ? (PLAYERS[match.id]||[]).find(p=>p.id===appState.captain)?.name||'None' : 'Not selected';
  if (vcName) vcName.textContent = appState.viceCaptain ? (PLAYERS[match.id]||[]).find(p=>p.id===appState.viceCaptain)?.name||'None' : 'Not selected';
  const btn = document.getElementById('preview-btn');
  if (btn) { btn.disabled = !appState.captain||!appState.viceCaptain; btn.style.opacity = !appState.captain||!appState.viceCaptain?'0.4':'1'; }
};

window.proceedToPreview = function() {
  if (!appState.captain || !appState.viceCaptain) return showToast('Select captain and vice captain', 'error');
  navigateTo('team-preview');
};

function renderTeamPreview() {
  const el = document.getElementById('team-preview-content');
  if (!el || !appState.activeMatch) return;
  const match = appState.activeMatch;
  const selectedPlayerObjs = (PLAYERS[match.id] || []).filter(p => appState.selectedPlayers.includes(p.id));
  const byRole = { WK: [], BAT: [], ALL: [], BOWL: [] };
  selectedPlayerObjs.forEach(p => { if (byRole[p.role]) byRole[p.role].push(p); });

  el.innerHTML = `
    <div class="glass-card rounded-2xl p-4 mb-4" style="background:linear-gradient(135deg,rgba(34,197,94,0.15),rgba(16,185,129,0.05));border:1px solid rgba(34,197,94,0.3);text-align:center">
      <p style="font-family:Lexend;font-size:18px;font-weight:800">Team Preview</p>
      <p style="font-size:13px;color:var(--color-outline);margin-top:4px">${match.team1.short} vs ${match.team2.short} • ${match.league}</p>
    </div>

    <!-- Cricket field visualization -->
    <div style="background:radial-gradient(ellipse at center, rgba(34,197,94,0.12) 0%, transparent 70%);border:1px solid rgba(34,197,94,0.15);border-radius:24px;padding:24px;margin-bottom:16px">
      ${Object.entries(byRole).filter(([,players])=>players.length).map(([role, players])=>`
        <div style="margin-bottom:16px;text-align:center">
          <p style="font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${getRoleColor(role)};margin-bottom:10px">${getRoleLabel(role)}</p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
            ${players.map(p=>{
              const isCap = appState.captain === p.id;
              const isVC = appState.viceCaptain === p.id;
              return `
                <div style="text-align:center;position:relative">
                  <div style="width:52px;height:52px;border-radius:50%;background:${isCap?'rgba(245,158,11,0.2)':isVC?'rgba(168,85,247,0.2)':'rgba(255,255,255,0.06)'};border:2px solid ${isCap?'#f59e0b':isVC?'#a855f7':getRoleColor(p.role)};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;margin:0 auto;box-shadow:${isCap?'0 0 16px rgba(245,158,11,0.4)':isVC?'0 0 12px rgba(168,85,247,0.3)':'none'}">
                    ${p.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                  </div>
                  ${isCap?`<span style="position:absolute;top:-4px;right:-4px;background:#f59e0b;color:#422006;font-size:9px;font-weight:900;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center">C</span>`:''}
                  ${isVC?`<span style="position:absolute;top:-4px;right:-4px;background:#a855f7;color:white;font-size:8px;font-weight:900;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center">VC</span>`:''}
                  <p style="font-size:11px;font-weight:700;margin-top:5px;max-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name.split(' ').pop()}</p>
                  <p style="font-size:9px;color:${getRoleColor(p.role)}">${p.team}</p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Submit button -->
    <button class="btn btn-primary btn-block btn-lg" onclick="submitTeam()" style="margin-bottom:8px">
      <span class="material-symbols-outlined icon-sm icon-filled">save</span>
      Save Team & Join Contest
    </button>
    <button class="btn btn-ghost btn-block" onclick="navigateTo('captain-select')">← Edit Captain</button>
  `;
}

window.submitTeam = function() {
  showToast('Team saved! Joining contest...', 'success');
  setTimeout(() => { navigateTo('my-contests'); }, 1000);
};
