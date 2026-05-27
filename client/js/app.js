// ============================================================
// CriceLite Premium — Main App Controller
// ============================================================

let onboardStep = 0;

// ── BOOT ────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  loadState();

  // Show splash, then route
  setTimeout(() => {
    document.getElementById('screen-splash').classList.remove('active');
    if (!localStorage.getItem('cricelite_onboarded')) {
      showScreen('onboarding');
    } else if (appState.currentUser?.isAdmin) {
      showScreen('admin');
      renderAdmin('dashboard');
    } else if (isLoggedIn()) {
      showScreen('home');
      renderHome();
      updateAvatarInitials();
    } else {
      showScreen('login');
    }
  }, 2200);
});

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  const el = document.getElementById('screen-' + id);
  if (el) {
    el.style.display = 'block';
    el.classList.add('active');
    void el.offsetWidth; // reflow for animation
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }
}

// override navigateTo to use showScreen
window.navigateTo = function(screen, params = {}) {
  if (!isLoggedIn() && !['login','signup','otp','onboarding','splash'].includes(screen)) {
    showScreen('login');
    return;
  }
  if (params.matchId) appState.activeMatch = MATCHES.find(m => m.id === params.matchId) || null;
  if (params.contestId && appState.activeMatch) {
    appState.activeContest = (CONTESTS[appState.activeMatch.id] || []).find(c => c.id === params.contestId) || null;
  }
  showScreen(screen);
  window.scrollTo(0, 0);
  updateBottomNavActive(screen);
  // Dynamic renders
  const renders = {
    home: renderHome,
    matches: renderMatches,
    'contest-list': () => renderContestList(params),
    'live-match': () => renderLiveMatch(params),
    leaderboard: renderLeaderboard,
    wallet: renderWallet,
    notifications: renderNotifications,
    'my-contests': renderMyContests,
    'my-predictions': renderMyPredictions,
    profile: renderProfile,
    rewards: renderRewards,
    'fantasy-builder': () => renderFantasyBuilder(params),
    'captain-select': renderCaptainSelect,
    'team-preview': renderTeamPreview,
    'add-money': renderAddMoney,
    'withdraw': renderWithdraw,
    admin: () => renderAdmin('dashboard'),
  };
  if (renders[screen]) renders[screen]();
};

function updateBottomNavActive(screen) {
  const map = {
    home: 'home', matches: 'matches', 'contest-list': 'matches',
    leaderboard: 'rewards', rewards: 'rewards',
    wallet: 'wallet', 'add-money': 'wallet', withdraw: 'wallet',
    profile: 'profile', notifications: 'profile',
  };
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const target = map[screen];
  if (target) {
    document.querySelectorAll('.nav-item').forEach(n => {
      if (n.id === 'nav-' + target || n.getAttribute('data-nav') === target) n.classList.add('active');
    });
  }
}

function updateAvatarInitials() {
  const user = appState.currentUser;
  if (!user) return;
  document.querySelectorAll('#avatar-initials, #avatar-initials-m').forEach(el => {
    if (el) el.textContent = (user.name || 'U').charAt(0).toUpperCase();
  });
}

// ── ONBOARDING ───────────────────────────────────────────────
window.onboardNext = function() {
  const slides = document.querySelectorAll('.onboard-slide');
  const dots = document.querySelectorAll('.onboard-dot');
  if (onboardStep < slides.length - 1) {
    slides[onboardStep].classList.add('hidden');
    onboardStep++;
    slides[onboardStep].classList.remove('hidden');
    dots.forEach((d, i) => d.classList.toggle('active', i === onboardStep));
    if (onboardStep === slides.length - 1) {
      document.getElementById('onboard-next-btn').innerHTML =
        'Start Playing <span class="material-symbols-outlined icon-sm">arrow_forward</span>';
    }
  } else {
    localStorage.setItem('cricelite_onboarded', '1');
    navigateTo('login');
  }
};

// ── AUTH HANDLERS ────────────────────────────────────────────
window.handleLogin = function() {
  const email = document.getElementById('login-email')?.value?.trim();
  const password = document.getElementById('login-password')?.value;
  if (!email || !password) return showToast('Please fill in all fields', 'error');
  const result = login(email, password);
  if (result.success) {
    showToast('Welcome back, ' + result.user.name.split(' ')[0] + '! 🏏', 'success');
    setTimeout(() => {
      if (result.user.isAdmin) {
        showScreen('admin');
        renderAdmin('dashboard');
      } else {
        updateAvatarInitials();
        navigateTo('home');
      }
    }, 600);
  } else {
    showToast(result.error, 'error');
  }
};

window.handleRegister = function() {
  const name = document.getElementById('reg-name')?.value?.trim();
  const email = document.getElementById('reg-email')?.value?.trim();
  const phone = document.getElementById('reg-phone')?.value?.trim();
  const password = document.getElementById('reg-password')?.value;
  const terms = document.getElementById('terms-check')?.checked;
  if (!name || !email || !phone || !password) return showToast('Please fill in all fields', 'error');
  if (password.length < 6) return showToast('Password must be at least 6 characters', 'error');
  if (!terms) return showToast('Please accept Terms of Service', 'error');
  const result = register({ name, email, phone, password });
  if (result.success) {
    showToast('Account created! Verify OTP 🎉', 'success');
    setTimeout(() => showScreen('otp'), 500);
  } else {
    showToast(result.error, 'error');
  }
};

window.verifyOTP = function() {
  const otp = [0,1,2,3].map(i => document.getElementById('otp'+i)?.value || '').join('');
  if (otp.length < 4) return showToast('Enter 4-digit OTP', 'error');
  // Mock: any OTP works
  showToast('Phone verified! Welcome to CriceLite 🏏', 'success');
  setTimeout(() => {
    updateAvatarInitials();
    navigateTo('home');
  }, 700);
};

window.otpNext = function(el, nextIndex) {
  if (el.value.length === 1) document.getElementById('otp' + nextIndex)?.focus();
};
window.otpDone = function(el) {
  if (el.value.length === 1) el.blur();
};

window.togglePwd = function(inputId, icon) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') { input.type = 'text'; icon.textContent = 'visibility_off'; }
  else { input.type = 'password'; icon.textContent = 'visibility'; }
};

// ── ADD MONEY ────────────────────────────────────────────────
function renderAddMoney() {
  const el = document.getElementById('add-money-balance');
  if (el) el.textContent = formatCurrency(getTotalBalance());
}

window.setAddAmount = function(amount) {
  const inp = document.getElementById('add-money-input');
  if (inp) inp.value = amount;
};

window.handleAddMoney = function() {
  const amount = parseFloat(document.getElementById('add-money-input')?.value || 0);
  const method = document.querySelector('input[name="pay-method"]:checked')?.value || 'UPI';
  if (!amount || amount < 10) return showToast('Minimum deposit is ₹10', 'error');
  // Simulate payment processing
  showToast('Processing payment...', 'info', 1500);
  setTimeout(() => {
    addMoney(amount, method);
    showToast('₹' + amount + ' added to wallet! 💰', 'success');
    setTimeout(() => navigateTo('wallet'), 800);
  }, 1500);
};

// ── WITHDRAW ────────────────────────────────────────────────
function renderWithdraw() {
  const w = document.getElementById('withdraw-winnings');
  const c = document.getElementById('withdraw-cash');
  if (w) w.textContent = formatCurrency(appState.wallet.winnings);
  if (c) c.textContent = formatCurrency(appState.wallet.balance);
}

window.setWithdrawAmount = function(amount) {
  const inp = document.getElementById('withdraw-amount');
  if (inp) inp.value = amount;
};

window.handleWithdraw = function() {
  const amount = parseFloat(document.getElementById('withdraw-amount')?.value || 0);
  const method = document.querySelector('input[name="withdraw-to"]:checked')?.value || 'bank';
  if (!amount || amount < 100) return showToast('Minimum withdrawal is ₹100', 'error');
  const result = withdrawMoney(amount, method);
  if (result.success) {
    showToast('Withdrawal request submitted! Processing in 24-48 hrs 🏦', 'success');
    setTimeout(() => navigateTo('wallet'), 1000);
  } else {
    showToast(result.error, 'error');
  }
};
