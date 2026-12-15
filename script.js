const API_BASE_URL = (() => {
  const { hostname, port, protocol } = window.location;
  const isLoopback = hostname === 'localhost' || hostname === '127.0.0.1';
  return isLoopback && port === '5500' ? `${protocol}//${hostname}:8010` : '';
})();

function apiEndpoint(path) {
  return `${API_BASE_URL}${path}`;
}

const splashScreen = document.getElementById('splashScreen');
const onboardingSlides = Array.from(document.querySelectorAll('.onboarding-slide'));
const stepDots = Array.from(document.querySelectorAll('.step-dot'));
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');
const startAppBtn = document.getElementById('startAppBtn');
const skipIntroBtn = document.getElementById('skipIntroBtn');
const loginScreen = document.getElementById('loginScreen');
const registerScreen = document.getElementById('registerScreen');
const appScreen = document.getElementById('appScreen');
const loginBtn = document.getElementById('loginBtn');
const createAccountBtn = document.getElementById('createAccountBtn');
const guestAccessBtn = document.getElementById('guestAccessBtn');
const guestAuthBtn = document.getElementById('guestAuthBtn');
const profileAccountStatus = document.getElementById('profileAccountStatus');
const backToLoginBtn = document.getElementById('backToLoginBtn');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const authHint = document.getElementById('authHint');
const accountForm = document.getElementById('accountForm');
const registerNameInput = document.getElementById('registerNameInput');
const registerEmailInput = document.getElementById('registerEmailInput');
const registerPasswordInput = document.getElementById('registerPasswordInput');
const registerConfirmInput = document.getElementById('registerConfirmInput');
const saveAccountBtn = document.getElementById('saveAccountBtn');
const googleSignInWrap = document.getElementById('googleSignInWrap');
const googleSignInButton = document.getElementById('googleSignInButton');
const form = document.getElementById('mood-form');
const moodScanButton = document.getElementById('moodScanButton');
const moodScanStatus = document.getElementById('moodScanStatus');
const scanFactors = document.getElementById('scanFactors');
const moodSelect = document.getElementById('mood');
const moodDurationSelect = document.getElementById('moodDuration');
const moodImpactSelect = document.getElementById('moodImpact');
const stressSlider = document.getElementById('stress');
const sleepHoursInput = document.getElementById('sleepHours');
const stepsCountInput = document.getElementById('stepsCount');
const healthImportSection = document.getElementById('healthImportSection');
const healthImportButton = document.getElementById('healthImportButton');
const healthImportStatus = document.getElementById('healthImportStatus');
const healthSources = { sleep: null, steps: null };
let healthInputVersion = 0;
const stressValue = document.querySelector('.range-value span');
const moodScore = document.getElementById('mood-score');
const wellnessCheckBtn = document.getElementById('wellnessCheckBtn');
const stressLevel = document.getElementById('stress-level');
const sleepLevel = document.getElementById('sleep-level');
const supportLevel = document.getElementById('support-level');
const resultTitle = document.getElementById('result-title');
const riskBadge = document.getElementById('risk-badge');
const resultDescription = document.getElementById('result-description');
const recommendations = document.getElementById('recommendations');
const toast = document.getElementById('toast');
const navButtons = document.querySelectorAll('.nav-btn');
const quickActionButtons = document.querySelectorAll('.quick-action-btn');
const panels = document.querySelectorAll('.screen-panel');
const toggleButtons = document.querySelectorAll('.toggle-button');
const enablePushBtn = document.getElementById('enablePushBtn');
const notifyBtn = document.querySelector('.notify-btn');
const notifyCount = document.querySelector('.notify-count');
const notificationPanel = document.getElementById('notificationPanel');
const notificationSummary = document.getElementById('notificationSummary');
const markAllNotificationsRead = document.getElementById('markAllNotificationsRead');
const profileSheet = document.getElementById('profileSheet');
const avatarBtn = document.querySelector('.avatar-btn');
const welcomeName = document.getElementById('welcomeName');
const homeGreeting = document.getElementById('homeGreeting');
const homeDate = document.getElementById('homeDate');
const bottomSheet = document.getElementById('metricBottomSheet');
const sheetBackdrop = document.getElementById('sheetBackdrop');
const closeSheetBtn = document.getElementById('closeSheetBtn');
const activityItems = document.querySelectorAll('.activity-item');
const activityExplainerText = document.getElementById('activityExplainerText');
const activityTipsList = document.getElementById('activityTipsList');
const detailTitle = document.getElementById('detailTitle');
const detailMood = document.getElementById('detailMood');
const detailSummary = document.getElementById('detailSummary');
const detailStress = document.getElementById('detailStress');
const detailSleep = document.getElementById('detailSleep');
const detailNote = document.getElementById('detailNote');
const moodTimeline = document.getElementById('moodTimeline');
const positiveMoodDays = document.getElementById('positiveMoodDays');
const attentionMoodDays = document.getElementById('attentionMoodDays');
const themeToggle = document.querySelector('.theme-toggle');
const logoutBtn = document.getElementById('logoutBtn');
const aiMessages = document.getElementById('aiMessages');
const aiAssistantForm = document.getElementById('aiAssistantForm');
const aiAssistantInput = document.getElementById('aiAssistantInput');
const aiAssistantSend = document.getElementById('aiAssistantSend');
const aiModeStatus = document.getElementById('aiModeStatus');
const aiClearHistoryBtn = document.getElementById('aiClearHistoryBtn');
const aiQuickButtons = document.querySelectorAll('.ai-quick-btn');
const chartLine = document.getElementById('chartLine');
const chartArea = document.getElementById('chartArea');
const moodChartElement = document.getElementById('moodChart');
const moodChartPoints = moodChartElement ? moodChartElement.querySelector('.chart-points') : null;
const moodChartLabels = document.getElementById('moodChartLabels');
const moodChartEmpty = document.getElementById('moodChartEmpty');
const moodChartUpdated = document.getElementById('moodChartUpdated');
const sleepTrendLine = document.getElementById('sleepTrendLine');
const recoveryTrendLine = document.getElementById('recoveryTrendLine');
const stepsTrendLine = document.getElementById('stepsTrendLine');
const healthDetailTitle = document.getElementById('healthDetailTitle');
const healthDetailPill = document.getElementById('healthDetailPill');
const healthDetailValue = document.getElementById('healthDetailValue');
const healthDetailDelta = document.getElementById('healthDetailDelta');
const healthDetailText = document.getElementById('healthDetailText');
const memoryPads = document.querySelectorAll('.memory-pad');
const memoryStartButton = document.getElementById('memoryStart');
const focusChoices = document.querySelectorAll('.focus-choice');
const focusStartButton = document.getElementById('focusStart');
const breathingStartButton = document.getElementById('breathingStart');
const mindfulStartButton = document.getElementById('mindfulStart');
const ambienceToggle = document.getElementById('ambienceToggle');
const ambienceVolume = document.getElementById('ambienceVolume');
const ambienceVolumeValue = document.getElementById('ambienceVolumeValue');
const installAppBtn = document.getElementById('installAppBtn');
const youtubeMusicForm = document.getElementById('youtubeMusicForm');
const youtubeMusicUrl = document.getElementById('youtubeMusicUrl');
const youtubeMusicStatus = document.getElementById('youtubeMusicStatus');
const youtubeMusicPlayer = document.getElementById('youtubeMusicPlayer');
const youtubeMusicOpen = document.getElementById('youtubeMusicOpen');
const youtubeMusicDock = document.getElementById('youtubeMusicDock');
const youtubeMusicDockHandle = document.getElementById('youtubeMusicDockHandle');
const youtubeMusicMinimize = document.getElementById('youtubeMusicMinimize');
const youtubeMusicStop = document.getElementById('youtubeMusicStop');
let youtubeMusicDragState = null;
let deferredInstallPrompt = null;
let isGuestSession = false;
let onboardingStep = 0;

const ACCOUNT_FLAG_KEY = 'mindbloom_account_created';
const ACCOUNT_EMAIL_KEY = 'mindbloom_account_email';
const ACCOUNT_NAME_KEY = 'mindbloom_account_name';
const ACCOUNT_PROVIDER_KEY = 'mindbloom_account_provider';
const MOOD_HISTORY_KEY = 'mindbloom_daily_mood_history_v1';
const NOTIFICATION_READ_KEY = 'mindbloom_notification_read_v1';
let moodScanTimeout = null;
let googleClientId = '';
let googleSignInReady = false;
let googleInitAttempts = 0;
let googleInitRetryTimer = null;
let csrfToken = '';
let backendAuthAvailable = true;
const volatileStore = new Map();
const AI_CHAT_HISTORY_KEY = 'mindbloom_ai_history_v1';
const AI_HISTORY_LIMIT = 30;
const AI_STREAM_CHAR_DELAY = 16;
let aiHistory = [];
let latestMoodResult = {
  title: 'Belum ada check-in',
  risk: 'Belum ada',
  description: 'Belum ada hasil check-in tersimpan.'
};
let memorySequence = [];
let memoryInputPosition = 0;
let memoryScoreValue = 0;
let memoryLevelValue = 1;
let memoryRunning = false;
let memoryShowingSequence = false;
let memoryPlaybackTimeouts = [];
let focusInterval = null;
let focusSecondsRemaining = 20;
let focusScoreValue = 0;
let focusTargetSymbol = '';
let focusRunning = false;
let breathingInterval = null;
let breathingElapsed = 0;
let breathingScoreValue = 0;
let mindfulInterval = null;
let mindfulSecondsRemaining = 30;
let mindfulScoreValue = 0;
let mindfulTargetEmoji = '';
let mindfulRunning = false;
let ambienceAudioContext = null;
let ambienceMasterGain = null;
let ambienceProgressionInterval = null;

const moodWeights = {
  happy: 8,
  calm: 12,
  low: 25,
  stressed: 28,
  anxious: 30
};

const moodDisplayNames = {
  happy: 'Bahagia',
  calm: 'Biasa',
  low: 'Sedih',
  stressed: 'Stres',
  anxious: 'Cemas'
};

const symptomWeights = {
  sleep: 12,
  focus: 10,
  panic: 18,
  social: 12,
  hopeless: 20,
  appetite: 8,
  irritability: 12,
  fatigue: 10,
  rumination: 12,
  physical: 10
};

const durationWeights = {
  today: 0,
  few_days: 4,
  one_week: 7,
  two_weeks: 11,
  month_plus: 15
};

const durationLabels = {
  today: 'Hari ini',
  few_days: 'Beberapa hari',
  one_week: 'Sekitar satu minggu',
  two_weeks: 'Satu sampai dua minggu',
  month_plus: 'Lebih dari dua minggu'
};

const impactWeights = {
  none: 0,
  mild: 5,
  moderate: 11,
  severe: 17
};

const impactLabels = {
  none: 'Tidak mengganggu',
  mild: 'Sedikit mengganggu',
  moderate: 'Cukup mengganggu',
  severe: 'Sangat mengganggu'
};

const symptomLabels = {
  sleep: 'Tidur',
  focus: 'Fokus',
  panic: 'Panik',
  social: 'Menarik diri',
  hopeless: 'Putus asa',
  fatigue: 'Lelah',
  appetite: 'Perubahan nafsu makan',
  irritability: 'Mudah tersinggung',
  rumination: 'Pikiran berulang',
  physical: 'Ketegangan fisik'
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 1700);
}

function getStoredValue(key) {
  try {
    const value = localStorage.getItem(key);
    if (value !== null) return value;
  } catch (error) {
    // Ignore and fallback to in-memory storage.
  }

  return volatileStore.has(key) ? volatileStore.get(key) : null;
}

function setStoredValue(key, value) {
  volatileStore.set(key, value);

  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    return volatileStore.has(key);
  }
}

function normalizeEmail(value) {
  return (value || '').trim().toLowerCase();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function fetchGoogleClientId() {
  if (googleClientId) return googleClientId;

  try {
    const response = await fetch(apiEndpoint('/api/auth/google/config'), {
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      if (response.status === 404) {
        backendAuthAvailable = false;
      }
      return '';
    }
    const config = await response.json();
    googleClientId = (config && config.clientId ? String(config.clientId) : '').trim();
    backendAuthAvailable = true;
    return googleClientId;
  } catch (error) {
    backendAuthAvailable = false;
    return '';
  }
}

function scheduleGoogleSignInRetry() {
  if (googleSignInReady || googleInitRetryTimer) return;
  if (googleInitAttempts >= 15) {
    if (googleSignInWrap) googleSignInWrap.classList.add('google-disabled');
    if (googleSignInButton) {
      googleSignInButton.textContent = 'Google Sign-In belum siap. Klik untuk coba lagi.';
    }
    return;
  }

  googleInitRetryTimer = setTimeout(() => {
    googleInitRetryTimer = null;
    initializeGoogleSignIn();
  }, 600);
}

async function ensureCsrfToken() {
  if (csrfToken) return csrfToken;

  try {
    const response = await fetch(apiEndpoint('/api/auth/csrf'), {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      if (response.status === 404) {
        backendAuthAvailable = false;
      }
      return '';
    }
    const payload = await response.json().catch(() => ({}));
    csrfToken = payload && payload.csrfToken ? String(payload.csrfToken) : '';
    backendAuthAvailable = true;
    return csrfToken;
  } catch (error) {
    backendAuthAvailable = false;
    return '';
  }
}

function hasRegisteredAccount() {
  return getStoredValue(ACCOUNT_FLAG_KEY) === 'true';
}

function saveAccount(email, provider, name = '') {
  const savedFlag = setStoredValue(ACCOUNT_FLAG_KEY, 'true');
  const savedEmail = setStoredValue(ACCOUNT_EMAIL_KEY, email);
  const savedProvider = setStoredValue(ACCOUNT_PROVIDER_KEY, provider);
  if (name.trim()) setStoredValue(ACCOUNT_NAME_KEY, name.trim());
  return savedFlag && savedEmail && savedProvider;
}

function getNameFromEmail(email) {
  const emailName = String(email || '').split('@')[0] || '';
  const nameParts = emailName.replace(/[._+-]+/g, ' ').replace(/\d+/g, ' ').trim().split(/\s+/).filter(Boolean);
  if (!nameParts.length) return 'Teman';
  return nameParts.map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

function updateWelcomeName(name) {
  const fullName = String(name || '').trim();
  const firstName = fullName.split(/\s+/)[0] || 'Teman';
  if (welcomeName) welcomeName.textContent = `Halo, ${firstName}`;
  document.querySelectorAll('.profile-user-name').forEach((element) => {
    element.textContent = fullName || firstName;
  });
  document.querySelectorAll('.profile-user-initial').forEach((element) => {
    element.textContent = firstName.charAt(0).toUpperCase();
  });
  if (avatarBtn) {
    avatarBtn.textContent = firstName.charAt(0).toUpperCase();
    avatarBtn.setAttribute('aria-label', `Profil ${fullName || firstName}`);
  }
}

function getGreetingByHour(hour) {
  if (hour >= 5 && hour < 11) return 'Selamat pagi';
  if (hour >= 11 && hour < 15) return 'Selamat siang';
  if (hour >= 15 && hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

function updateHomeGreeting() {
  const now = new Date();
  if (homeGreeting) homeGreeting.textContent = getGreetingByHour(now.getHours());
  if (homeDate) {
    const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const dateOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    if (localTimeZone) dateOptions.timeZone = localTimeZone;
    homeDate.textContent = new Intl.DateTimeFormat('id-ID', dateOptions).format(now);
  }
}

async function apiFetch(url, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = {
    Accept: 'application/json',
    ...(options.headers || {})
  };

  if (method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS') {
    const token = await ensureCsrfToken();
    if (token) {
      headers['X-CSRF-Token'] = token;
    }
  }

  const fetchOptions = {
    ...options,
    credentials: 'include',
    headers
  };

  return fetch(apiEndpoint(url), fetchOptions);
}

async function verifyDashboardAccess() {
  try {
    const response = await apiFetch('/api/private/dashboard');
    return response.ok;
  } catch (error) {
    return false;
  }
}

async function createBackendSessionWithPassword(email, password) {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  };

  let response;
  try {
    response = await apiFetch('/api/auth/login', requestOptions);
  } catch (error) {
    throw new Error('Backend tidak dapat dijangkau. Pastikan server MindBloom sedang berjalan.');
  }

  if (response.status === 404 || response.status === 405 || response.status === 501) {
    throw new Error('Backend autentikasi tidak tersedia.');
  }

  let payload = await response.json().catch(() => ({}));

  if (response.status === 403 && /csrf/i.test(String(payload && payload.error ? payload.error : ''))) {
    csrfToken = '';
    await ensureCsrfToken();
    try {
      response = await apiFetch('/api/auth/login', requestOptions);
    } catch (error) {
      throw new Error('Backend tidak dapat dijangkau. Pastikan server MindBloom sedang berjalan.');
    }

    if (response.status === 404 || response.status === 405 || response.status === 501) {
      throw new Error('Backend autentikasi tidak tersedia.');
    }

    payload = await response.json().catch(() => ({}));
  }

  if (!response.ok) {
    const message = payload && payload.error ? payload.error : 'Login backend gagal';
    throw new Error(message);
  }

  backendAuthAvailable = true;

  return payload;
}

async function registerBackendAccount(name, email, password) {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, password })
  };

  let response;
  try {
    response = await apiFetch('/api/auth/register', requestOptions);
  } catch (error) {
    throw new Error('Backend tidak dapat dijangkau. Pastikan server MindBloom sedang berjalan.');
  }

  if (response.status === 404 || response.status === 405 || response.status === 501) {
    throw new Error('Backend autentikasi tidak tersedia.');
  }

  let payload = await response.json().catch(() => ({}));

  if (response.status === 403 && /csrf/i.test(String(payload && payload.error ? payload.error : ''))) {
    csrfToken = '';
    await ensureCsrfToken();
    try {
      response = await apiFetch('/api/auth/register', requestOptions);
    } catch (error) {
      throw new Error('Backend tidak dapat dijangkau. Pastikan server MindBloom sedang berjalan.');
    }

    if (response.status === 404 || response.status === 405 || response.status === 501) {
      throw new Error('Backend autentikasi tidak tersedia.');
    }

    payload = await response.json().catch(() => ({}));
  }

  if (!response.ok) {
    const message = payload && payload.error ? payload.error : 'Registrasi akun gagal';
    throw new Error(message);
  }

  backendAuthAvailable = true;

  return payload;
}

async function getSessionUser() {
  try {
    const response = await apiFetch('/api/session/me');
    if (!response.ok) return null;
    const payload = await response.json().catch(() => ({}));
    return payload && payload.user ? payload.user : null;
  } catch (error) {
    return null;
  }
}

function updateAuthState() {
  const registered = hasRegisteredAccount();

  if (loginBtn) {
    loginBtn.disabled = false;
    loginBtn.classList.remove('is-disabled');
  }

  if (authHint) {
    authHint.textContent = registered
      ? 'Akun kamu siap digunakan. Masuk atau lanjutkan sebagai tamu.'
      : 'Masuk atau buat akun gratis. Kamu juga bisa menjelajah sebagai tamu.';
  }

  if (profileAccountStatus) {
    profileAccountStatus.textContent = isGuestSession
      ? 'Mode tamu · check-in tersimpan di perangkat'
      : 'Akun MindBloom';
  }
  if (aiModeStatus) aiModeStatus.textContent = isGuestSession ? 'Mode lokal' : 'AI online jika tersedia';
  if (guestAuthBtn) guestAuthBtn.classList.toggle('hidden', !isGuestSession);
  if (logoutBtn) logoutBtn.classList.toggle('hidden', isGuestSession);
}

async function verifyGoogleCredentialWithBackend(credential) {
  const response = await apiFetch('/api/auth/google/verify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({ credential })
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload && payload.error ? payload.error : 'Verifikasi Google gagal';
    throw new Error(message);
  }

  return payload;
}

async function handleGoogleCredentialResponse(response) {
  const credential = response && response.credential ? response.credential : '';
  if (!credential) {
    showToast('Google Sign-In gagal, coba lagi');
    return;
  }

  try {
    const verified = await verifyGoogleCredentialWithBackend(credential);
    const email = normalizeEmail(verified.email || '');
    const fullName = (verified.name || '').trim();

    if (!isValidEmail(email)) {
      showToast('Email Google tidak valid');
      return;
    }

    if (!saveAccount(email, 'google', fullName)) {
      showToast('Gagal simpan akun Google di perangkat');
      return;
    }

    isGuestSession = false;
    if (registerNameInput && fullName) registerNameInput.value = fullName;
    if (registerEmailInput) registerEmailInput.value = email;
    if (emailInput) emailInput.value = email;

    updateAuthState();
    updateWelcomeName(fullName || getNameFromEmail(email));
    if (registerScreen) registerScreen.classList.remove('active');
    splashScreen.classList.add('hidden');
    loginScreen.classList.remove('active');
    appScreen.classList.add('active');
    showToast('Google Sign-In berhasil');
  } catch (error) {
    showToast(error.message || 'Verifikasi Google gagal');
  }
}

async function initializeGoogleSignIn() {
  if (googleSignInReady) return;
  googleInitAttempts += 1;

  if (!googleSignInWrap || !googleSignInButton) {
    return;
  }

  googleClientId = await fetchGoogleClientId();
  if (!googleClientId) {
    googleSignInWrap.classList.add('google-disabled');
    if (googleSignInButton) {
      googleSignInButton.textContent = 'Google Sign-In belum dikonfigurasi server';
    }
    return;
  }

  if (!window.google || !window.google.accounts || !window.google.accounts.id) {
    googleSignInWrap.classList.add('google-disabled');
    if (googleSignInButton) {
      googleSignInButton.textContent = 'Memuat Google Sign-In...';
    }
    scheduleGoogleSignInRetry();
    return;
  }

  window.google.accounts.id.initialize({
    client_id: googleClientId,
    callback: handleGoogleCredentialResponse,
    auto_select: false,
    cancel_on_tap_outside: true,
    context: 'signup'
  });

  googleSignInButton.textContent = '';
  window.google.accounts.id.renderButton(googleSignInButton, {
    theme: 'outline',
    size: 'large',
    shape: 'pill',
    text: 'signin_with',
    width: 280
  });

  googleSignInWrap.classList.remove('google-disabled');
  googleSignInReady = true;
}

function updateOnboarding(step) {
  onboardingStep = step;
  onboardingSlides.forEach((slide, index) => {
    slide.classList.toggle('active', index === step);
  });

  stepDots.forEach((dot, index) => {
    dot.classList.toggle('active', index === step);
  });

  const isLast = step === onboardingSlides.length - 1;
  prevStepBtn.classList.toggle('hidden', step === 0);
  nextStepBtn.classList.toggle('hidden', isLast);
  startAppBtn.classList.toggle('hidden', !isLast);
}

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function loadMoodHistory() {
  const raw = getStoredValue(MOOD_HISTORY_KEY);
  if (!raw) return [];

  try {
    const history = JSON.parse(raw);
    if (!Array.isArray(history)) return [];
    return history
      .filter((entry) => entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.dateKey) && Number.isFinite(Number(entry.wellnessScore)))
      .slice(-90);
  } catch (error) {
    return [];
  }
}

function getLastSevenDates() {
  const today = new Date();
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + index);
    return {
      date,
      dateKey: getLocalDateKey(date),
      label: new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(date).replace(/\.$/, '')
    };
  });
}

function renderMoodTimeline(entries, days) {
  if (!moodTimeline) return;
  moodTimeline.replaceChildren();
  let positiveCount = 0;
  let attentionCount = 0;

  entries.forEach((entry, index) => {
    const day = days[index];
    if (entry && (entry.mood === 'happy' || entry.mood === 'calm')) positiveCount += 1;
    else if (entry) attentionCount += 1;

    const row = document.createElement('div');
    row.className = `timeline-item${entry ? '' : ' no-entry'}`;
    row.dataset.dateKey = day.dateKey;
    row.dataset.hasEntry = entry ? 'true' : 'false';

    if (entry) {
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');
      row.dataset.mood = entry.mood;
      row.dataset.moodLabel = entry.moodLabel;
      row.dataset.summary = `Check-in ${entry.moodLabel.toLowerCase()} dengan wellness ${entry.wellnessScore}%. Durasi: ${entry.durationLabel || 'tidak dicatat'}; dampak: ${entry.impactLabel || 'tidak dicatat'}.`;
      row.dataset.stress = `${entry.stress}/10`;
        row.dataset.sleep = Number.isFinite(entry.sleepHours) ? `${entry.sleepHours} jam` : 'Tidak dicatat';
      row.dataset.wellness = `${entry.wellnessScore}%`;
      row.dataset.timestamp = entry.timestamp || '';
      row.dataset.factors = Array.isArray(entry.factors)
        ? entry.factors.join(' · ')
        : [entry.durationLabel, entry.impactLabel, ...(entry.symptoms || [])].filter(Boolean).join(' · ');
    }

    const dot = document.createElement('div');
    const isPositive = entry && (entry.mood === 'happy' || entry.mood === 'calm');
    const isWatch = entry && (entry.mood === 'stressed' || entry.mood === 'anxious');
    dot.className = `dot ${entry ? (isPositive ? 'green' : isWatch ? 'orange' : 'red') : 'muted'}`;

    const textBlock = document.createElement('div');
    const dateName = document.createElement('strong');
    dateName.textContent = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'short'
    }).format(day.date);
    const summary = document.createElement('small');
    if (entry) {
      const time = entry.timestamp
        ? new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date(entry.timestamp))
        : '';
      summary.textContent = `${entry.moodLabel} · Wellness ${entry.wellnessScore}%${time ? ` · ${time}` : ''}`;
    } else {
      summary.textContent = 'Belum ada check-in';
    }
    textBlock.append(dateName, summary);

    const tag = document.createElement('span');
    if (entry) {
      tag.className = `tag ${isPositive ? 'happy' : isWatch ? 'warn' : 'danger'}`;
      tag.textContent = entry.moodLabel;
    } else {
      tag.className = 'tag no-entry-tag';
      tag.textContent = 'Kosong';
    }

    row.append(dot, textBlock, tag);
    moodTimeline.appendChild(row);
  });

  if (positiveMoodDays) positiveMoodDays.textContent = `${positiveCount} hari`;
  if (attentionMoodDays) attentionMoodDays.textContent = `${attentionCount} hari`;
}

function showMoodTimelineDetail(row) {
  if (!row || row.dataset.hasEntry !== 'true') return;
  const date = new Date(`${row.dataset.dateKey}T12:00:00`);
  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(date);
  const mood = row.dataset.mood;
  const isPositive = mood === 'happy' || mood === 'calm';
  const isWatch = mood === 'stressed' || mood === 'anxious';

  detailTitle.textContent = dateLabel;
  detailSummary.textContent = row.dataset.summary;
  detailStress.textContent = row.dataset.stress;
  detailSleep.textContent = row.dataset.sleep || 'Tidak dicatat';
  detailNote.textContent = `Waktu ${row.dataset.timestamp ? new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date(row.dataset.timestamp)) : '-'} · Wellness ${row.dataset.wellness} · ${row.dataset.factors || 'Faktor tambahan tidak dicatat'}.`;
  detailMood.className = `tag ${isPositive ? 'happy' : isWatch ? 'warn' : 'danger'}`;
  detailMood.textContent = row.dataset.moodLabel;
}

function saveMoodCheckIn(checkIn) {
  const now = new Date();
  const dateKey = getLocalDateKey(now);
  const history = loadMoodHistory().filter((entry) => entry.dateKey !== dateKey);
  history.push({
    dateKey,
    mood: checkIn.mood,
    moodLabel: checkIn.moodLabel,
    wellnessScore: checkIn.wellnessScore,
    stress: checkIn.stress,
    sleepHours: checkIn.sleepHours,
    steps: checkIn.steps,
    sleepSource: checkIn.sleepSource,
    stepsSource: checkIn.stepsSource,
    duration: checkIn.duration,
    durationLabel: checkIn.durationLabel,
    impact: checkIn.impact,
    impactLabel: checkIn.impactLabel,
    symptoms: checkIn.symptoms,
    factors: checkIn.factors,
    timestamp: now.toISOString()
  });
  history.sort((first, second) => first.dateKey.localeCompare(second.dateKey));
  try {
    localStorage.setItem(MOOD_HISTORY_KEY, JSON.stringify(history.slice(-90)));
  } catch (error) {
    console.error('[MindBloom] Check-in tidak dapat disimpan:', error);
    moodScanStatus.textContent = 'Check-in gagal disimpan. Periksa penyimpanan perangkat dan coba lagi.';
    showToast('Check-in gagal disimpan');
    return false;
  }
  renderMoodChart();
  renderCheckInIndicators();
  return true;
}

function renderMoodChart() {
  if (!chartLine || !chartArea || !moodChartElement || !moodChartPoints) return;

  const historyByDate = new Map(loadMoodHistory().map((entry) => [entry.dateKey, entry]));
  const days = getLastSevenDates();
  const entries = days.map((day) => historyByDate.get(day.dateKey) || null);
  renderMoodTimeline(entries, days);
  const entriesWithTime = entries.filter((entry) => entry && entry.timestamp && Number.isFinite(new Date(entry.timestamp).getTime()));
  const latestEntry = entriesWithTime.sort((first, second) => new Date(second.timestamp) - new Date(first.timestamp))[0];
  if (moodChartUpdated) {
    if (latestEntry) {
      const savedAt = new Date(latestEntry.timestamp);
      const dateLabel = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(savedAt);
      const timeLabel = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(savedAt);
      moodChartUpdated.textContent = `Check-in terakhir: ${dateLabel}, pukul ${timeLabel}`;
    } else {
      moodChartUpdated.textContent = 'Waktu check-in akan muncul setelah data disimpan.';
    }
  }
  const labelNodes = moodChartLabels ? moodChartLabels.querySelectorAll('span') : [];
  labelNodes.forEach((label, index) => {
    label.textContent = days[index] ? days[index].label : '';
    label.setAttribute('aria-label', days[index] ? days[index].dateKey : '');
  });

  const hasEntries = entries.some(Boolean);
  moodChartElement.classList.toggle('hidden', !hasEntries);
  if (moodChartLabels) moodChartLabels.classList.toggle('hidden', !hasEntries);
  if (moodChartEmpty) moodChartEmpty.classList.toggle('hidden', hasEntries);
  if (!hasEntries) {
    chartLine.setAttribute('d', '');
    chartArea.setAttribute('d', '');
    moodChartPoints.replaceChildren();
    return;
  }

  const points = entries.map((entry, index) => entry ? {
    x: 20 + (280 / 6) * index,
    y: 110 - (Math.min(100, Math.max(0, Number(entry.wellnessScore))) * 0.9),
    entry,
    date: days[index].date
  } : null);
  const lineParts = [];
  const areaParts = [];
  let segment = [];

  const finishSegment = () => {
    if (!segment.length) return;
    lineParts.push(segment.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' '));
    if (segment.length > 1) {
      const segmentLine = segment.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
      areaParts.push(`${segmentLine} L ${segment[segment.length - 1].x} 110 L ${segment[0].x} 110 Z`);
    }
    segment = [];
  };

  points.forEach((point) => {
    if (point) segment.push(point);
    else finishSegment();
  });
  finishSegment();

  chartLine.setAttribute('d', lineParts.join(' '));
  chartArea.setAttribute('d', areaParts.join(' '));
  chartArea.setAttribute('fill', 'url(#chartFill)');
  moodChartPoints.replaceChildren();

  points.filter(Boolean).forEach((point) => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', point.x.toFixed(2));
    circle.setAttribute('cy', point.y.toFixed(2));
    circle.setAttribute('r', '4.5');
    const timeLabel = point.entry.timestamp
      ? new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date(point.entry.timestamp))
      : '';
    const dateLabel = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(point.date);
    circle.setAttribute('aria-label', `${dateLabel}${timeLabel ? ` pukul ${timeLabel}` : ''}: ${point.entry.moodLabel}, wellness ${point.entry.wellnessScore}%`);
    const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    title.textContent = `${dateLabel}${timeLabel ? ` pukul ${timeLabel}` : ''}: ${point.entry.moodLabel}, wellness ${point.entry.wellnessScore}%`;
    circle.appendChild(title);
    moodChartPoints.appendChild(circle);
  });
}

function openMetricSheet(metric) {
  updateRecordedMetricDetail(metric);
  if (sheetBackdrop) sheetBackdrop.classList.add('show');
  if (bottomSheet) {
    bottomSheet.hidden = false;
    bottomSheet.classList.add('show');
    bottomSheet.removeAttribute('inert');
    bottomSheet.setAttribute('aria-hidden', 'false');
  }
  document.body.classList.add('sheet-open');
  if (closeSheetBtn) closeSheetBtn.focus();
}

function closeMetricSheet() {
  if (sheetBackdrop) sheetBackdrop.classList.remove('show');
  if (bottomSheet) {
    bottomSheet.classList.remove('show');
    bottomSheet.setAttribute('inert', '');
    bottomSheet.setAttribute('aria-hidden', 'true');
    bottomSheet.hidden = true;
  }
  document.body.classList.remove('sheet-open');
}

function animateChartPaths() {
  const animatedPaths = document.querySelectorAll('path[data-animate="true"]');
  animatedPaths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    requestAnimationFrame(() => {
      path.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)';
      path.style.strokeDashoffset = '0';
    });
  });
}

function getRecordedMetric(entry, metric) {
  if (!entry) return null;
  const value = metric === 'sleep' ? entry.sleepHours
    : metric === 'steps' ? entry.steps
      : metric === 'stress' ? entry.stress
        : entry.wellnessScore;
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function formatRecordedMetric(value, metric) {
  if (value === null) return '--';
  if (metric === 'sleep') return `${value} jam`;
  if (metric === 'steps') return new Intl.NumberFormat('id-ID').format(value);
  if (metric === 'stress') return `${value}/10`;
  return `${value}%`;
}

function metricChartPath(days, history, metric, left, width, bottom, height) {
  const byDate = new Map(history.map((entry) => [entry.dateKey, entry]));
  const max = metric === 'sleep' ? 24 : metric === 'steps' ? 10000 : metric === 'stress' ? 10 : 100;
  let previous = false;
  return days.map((day, index) => {
    const value = getRecordedMetric(byDate.get(day.dateKey), metric);
    if (value === null) {
      previous = false;
      return '';
    }
    const x = left + (width * index) / Math.max(1, days.length - 1);
    const y = bottom - (Math.min(max, Math.max(0, value)) / max) * height;
    const command = previous ? 'L' : 'M';
    previous = true;
    return `${command}${x.toFixed(1)} ${y.toFixed(1)}${command === 'M' ? ' l0.1 0' : ''}`;
  }).filter(Boolean).join(' ');
}

function updateRecordedMetricDetail(metric) {
  const settings = {
    sleep: { title: 'Tidur', color: '#7d8eff', className: 'sleep-pill', description: 'Jam tidur yang kamu isi sendiri; bukan pengukuran kualitas tidur.' },
    steps: { title: 'Langkah', color: '#38c98f', className: 'steps-pill', description: 'Jumlah langkah yang kamu isi sendiri.' },
    recovery: { title: 'Wellness check-in', color: '#f7a94b', className: 'recovery-pill', description: 'Skor refleksi dari jawaban check-in, bukan pengukuran pemulihan atau diagnosis.' },
    stress: { title: 'Tekanan', color: '#9a7bff', className: 'stress-pill', description: 'Skala tekanan yang kamu laporkan sendiri.' }
  };
  const selected = settings[metric];
  if (!selected) return;
  const history = loadMoodHistory();
  const latest = history[history.length - 1];
  const value = getRecordedMetric(latest, metric);
  const source = latest && (metric === 'sleep' ? latest.sleepSource : metric === 'steps' ? latest.stepsSource : null);
  if (source && ['Apple Health', 'Health Connect'].includes(source.name) && !Number.isNaN(Date.parse(source.readAt))) {
    const time = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(source.readAt));
    const sleepDescription = source.name === 'Health Connect'
      ? 'Durasi sesi tidur dalam 24 jam sebelum impor dapat mencakup waktu terjaga.'
      : 'Durasi tertidur dalam 24 jam sebelum impor, bukan pengukuran kualitas tidur.';
    selected.description = `Sumber: ${source.name}, diimpor ${time}. ${metric === 'sleep' ? sleepDescription : 'Jumlah langkah hari itu hingga waktu impor.'}`;
  }
  const recorded = history.filter((entry) => getRecordedMetric(entry, metric) !== null);
  const previous = recorded.length > 1 ? getRecordedMetric(recorded[recorded.length - 2], metric) : null;
  const delta = value !== null && previous !== null ? `${value - previous > 0 ? '+' : ''}${Number((value - previous).toFixed(1))} vs catatan sebelumnya` : 'Belum ada perbandingan';
  const formatted = formatRecordedMetric(value, metric);
  const setText = (id, text) => {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
  };
  setText('healthDetailTitle', selected.title);
  setText('healthDetailPill', value === null ? 'Belum dicatat' : 'Dicatat');
  healthDetailPill.className = `metric-pill ${selected.className}`;
  setText('healthDetailValue', formatted);
  setText('healthDetailDelta', delta);
  setText('healthDetailText', selected.description);
  setText('sheetMetricName', selected.title);
  setText('sheetMetricValue', formatted);
  setText('sheetMetricBadge', value === null ? 'Belum dicatat' : 'Dicatat');
  document.getElementById('sheetMetricBadge').className = `metric-pill ${selected.className}`;
  setText('sheetMetricDelta', delta);
  setText('sheetMetricContext', selected.description);
  setText('sheetTargetValue', value === null ? 'Belum ada' : 'Check-in');
  setText('sheetStreakValue', `${recorded.length} hari`);
  setText('sheetTrendValue', previous === null || value === null ? '--' : `${value - previous > 0 ? '+' : ''}${Number((value - previous).toFixed(1))}`);
  setText('sheetInsightText', selected.description);
  const max = metric === 'sleep' ? 24 : metric === 'steps' ? 10000 : metric === 'stress' ? 10 : 100;
  const percent = value === null ? 0 : Math.min(100, Math.max(0, value / max * 100));
  document.getElementById('sheetMetricRing').style.background = `conic-gradient(${selected.color} 0 ${percent}%, rgba(125,142,255,0.12) ${percent}% 100%)`;
  document.getElementById('sheetChartLine').setAttribute('d', metricChartPath(getLastSevenDates(), history, metric, 18, 264, 108, 86));
  document.getElementById('sheetChartArea').setAttribute('d', '');
}

function renderCheckInIndicators() {
  const history = loadMoodHistory();
  const latest = history[history.length - 1];
  const days = getLastSevenDates();
  const byDate = new Map(history.map((entry) => [entry.dateKey, entry]));
  const values = ['sleep', 'steps', 'recovery', 'stress'];
  values.forEach((metric) => {
    const tile = document.querySelector(`.metric-tile[data-metric="${metric}"]`);
    const value = getRecordedMetric(latest, metric);
    const max = metric === 'sleep' ? 24 : metric === 'steps' ? 10000 : metric === 'stress' ? 10 : 100;
    tile.querySelector('span').textContent = formatRecordedMetric(value, metric);
    tile.querySelector('.metric-ring').style.setProperty('--value', value === null ? 0 : Math.min(100, value / max * 100));
  });
  moodScore.textContent = latest ? String(latest.wellnessScore) : '--';
  stressLevel.textContent = latest ? formatRecordedMetric(getRecordedMetric(latest, 'stress'), 'stress') : 'Belum ada';
  sleepLevel.textContent = latest ? formatRecordedMetric(getRecordedMetric(latest, 'sleep'), 'sleep') : 'Belum ada';
  supportLevel.textContent = latest ? 'Lihat hasil' : 'Belum ada';
  if (latest) {
    const symptoms = (latest.symptoms || []).map((label) => Object.keys(symptomLabels).find((key) => symptomLabels[key] === label)).filter(Boolean);
    const result = classifyResult(100 - latest.wellnessScore, symptoms, latest.mood, 0, latest.duration || 'today', latest.impact || 'none');
    updateUI(result, latest.factors || []);
    updateWellnessDisplay(100 - latest.wellnessScore, result);
  }
  sleepTrendLine.setAttribute('d', metricChartPath(days, history, 'sleep', 20, 280, 110, 90));
  recoveryTrendLine.setAttribute('d', metricChartPath(days, history, 'recovery', 20, 280, 110, 90));
  stepsTrendLine.setAttribute('d', metricChartPath(days, history, 'steps', 20, 280, 110, 90));
  const bars = document.getElementById('dailyBars');
  bars.replaceChildren();
  days.forEach((day) => {
    const entry = byDate.get(day.dateKey);
    const row = document.createElement('div');
    row.className = 'day-bar-row';
    const label = document.createElement('span');
    label.textContent = day.label;
    const track = document.createElement('div');
    track.className = 'bar-track';
    const fill = document.createElement('i');
    fill.className = 'bar-fill blue';
    fill.style.width = `${entry ? Math.max(0, Math.min(100, entry.wellnessScore)) : 0}%`;
    track.appendChild(fill);
    const value = document.createElement('strong');
    value.textContent = entry ? `${entry.wellnessScore}%` : '--';
    row.append(label, track, value);
    bars.appendChild(row);
  });
  const currentMonth = getLocalDateKey(new Date()).slice(0, 7);
  const monthly = history.filter((entry) => entry.dateKey.startsWith(currentMonth));
  const average = (items) => items.length ? items.reduce((sum, item) => sum + item, 0) / items.length : null;
  const avgMood = average(monthly.map((entry) => entry.wellnessScore));
  const avgSleep = average(monthly.map((entry) => getRecordedMetric(entry, 'sleep')).filter((value) => value !== null));
  const avgSteps = average(monthly.map((entry) => getRecordedMetric(entry, 'steps')).filter((value) => value !== null));
  document.getElementById('overviewMonth').textContent = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date());
  document.getElementById('overviewMood').textContent = avgMood === null ? '--' : `${Math.round(avgMood)}/100`;
  document.getElementById('overviewSleep').textContent = avgSleep === null ? '--' : `${avgSleep.toFixed(1)} jam`;
  document.getElementById('overviewSteps').textContent = avgSteps === null ? '--' : new Intl.NumberFormat('id-ID').format(Math.round(avgSteps));
  document.getElementById('overviewCount').textContent = `${monthly.length} hari`;
  document.getElementById('monthlyInsight').textContent = monthly.length ? `${monthly.length} hari check-in tersimpan di perangkat ini. Skor merupakan refleksi, bukan diagnosis.` : 'Belum ada check-in bulan ini.';
  const now = new Date();
  const monthDays = Array.from({ length: new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() }, (_, index) => ({ dateKey: getLocalDateKey(new Date(now.getFullYear(), now.getMonth(), index + 1)) }));
  document.getElementById('monthlyMoodLine').setAttribute('d', metricChartPath(monthDays, monthly, 'recovery', 20, 280, 112, 90));
  const thisWeek = days.map((day) => byDate.get(day.dateKey)).filter(Boolean).map((entry) => entry.wellnessScore);
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13);
  const previousStart = getLocalDateKey(weekStart);
  const previousEnd = days[0].dateKey;
  const lastWeek = history.filter((entry) => entry.dateKey >= previousStart && entry.dateKey < previousEnd).map((entry) => entry.wellnessScore);
  const currentAverage = average(thisWeek);
  const previousAverage = average(lastWeek);
  const change = currentAverage === null || previousAverage === null ? null : Math.round(currentAverage - previousAverage);
  document.getElementById('weeklyChange').textContent = change === null ? '--' : `${change > 0 ? '+' : ''}${change} poin`;
  document.getElementById('weeklyChangeText').textContent = change === null ? 'Perlu check-in di kedua periode untuk perbandingan.' : 'Rata-rata 7 hari dibanding 7 hari sebelumnya.';
  updateRecordedMetricDetail('sleep');
}

function switchScreen(target) {
  stopAllBrainGames();
  if (notificationPanel) notificationPanel.classList.remove('show');
  renderMoodChart();
  renderCheckInIndicators();

  panels.forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.screen === target);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === target);
  });

  if (profileSheet) {
    profileSheet.classList.remove('show');
  }
}

function setGameText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function scheduleMemoryPlayback(callback, delay) {
  const timeoutId = window.setTimeout(() => {
    memoryPlaybackTimeouts = memoryPlaybackTimeouts.filter((timerId) => timerId !== timeoutId);
    callback();
  }, delay);
  memoryPlaybackTimeouts.push(timeoutId);
}

function clearMemoryPlayback() {
  memoryPlaybackTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
  memoryPlaybackTimeouts = [];
}

function flashMemoryPad(colorIndex) {
  const pad = memoryPads[colorIndex];
  if (!pad) return;
  pad.classList.add('flash');
  window.setTimeout(() => pad.classList.remove('flash'), 320);
}

function playMemorySequence() {
  memoryShowingSequence = true;
  memoryInputPosition = 0;
  setGameText('memoryStatus', 'Perhatikan urutannya...');
  let delay = 400;

  memorySequence.forEach((colorIndex) => {
    scheduleMemoryPlayback(() => {
      if (memoryRunning) flashMemoryPad(colorIndex);
    }, delay);
    delay += 650;
  });

  scheduleMemoryPlayback(() => {
    if (!memoryRunning) return;
    memoryShowingSequence = false;
    setGameText('memoryStatus', 'Sekarang ulangi urutan warnanya.');
  }, delay + 120);
}

function startMemoryChallenge() {
  clearMemoryPlayback();
  memorySequence = [];
  memoryInputPosition = 0;
  memoryLevelValue = 1;
  memoryScoreValue = 0;
  memoryRunning = true;
  memoryShowingSequence = false;
  setGameText('memoryLevel', String(memoryLevelValue));
  setGameText('memoryScore', String(memoryScoreValue));
  if (memoryStartButton) memoryStartButton.textContent = 'Mulai ulang';
  memorySequence.push(Math.floor(Math.random() * memoryPads.length));
  playMemorySequence();
}

function handleMemoryPadPress(colorIndex) {
  if (!memoryRunning || memoryShowingSequence) return;
  flashMemoryPad(colorIndex);

  if (memorySequence[memoryInputPosition] !== colorIndex) {
    memoryRunning = false;
    setGameText('memoryStatus', `Urutan terlewat. Skor akhir ${memoryScoreValue}. Coba lagi kapan saja.`);
    if (memoryStartButton) memoryStartButton.textContent = 'Coba lagi';
    return;
  }

  memoryInputPosition += 1;
  if (memoryInputPosition < memorySequence.length) return;

  memoryScoreValue += memoryLevelValue * 10;
  memoryLevelValue += 1;
  setGameText('memoryScore', String(memoryScoreValue));
  setGameText('memoryLevel', String(memoryLevelValue));
  setGameText('memoryStatus', 'Bagus. Urutan berikutnya bertambah satu warna.');
  scheduleMemoryPlayback(() => {
    if (!memoryRunning) return;
    memorySequence.push(Math.floor(Math.random() * memoryPads.length));
    playMemorySequence();
  }, 720);
}

const focusSymbols = ['●', '▲', '■', '◆'];

function renderFocusRound() {
  if (!focusChoices.length) return;
  focusTargetSymbol = focusSymbols[Math.floor(Math.random() * focusSymbols.length)];
  setGameText('focusTarget', focusTargetSymbol);
  const targetPosition = Math.floor(Math.random() * focusChoices.length);
  const distractorSymbols = focusSymbols.filter((symbol) => symbol !== focusTargetSymbol);

  focusChoices.forEach((button, index) => {
    const symbol = index === targetPosition
      ? focusTargetSymbol
      : distractorSymbols[Math.floor(Math.random() * distractorSymbols.length)];
    button.dataset.symbol = symbol;
    button.textContent = symbol;
    button.setAttribute('aria-label', `Simbol ${symbol}`);
    button.disabled = !focusRunning;
  });
}

function finishFocusChallenge(message) {
  if (focusInterval) window.clearInterval(focusInterval);
  focusInterval = null;
  focusRunning = false;
  focusChoices.forEach((button) => { button.disabled = true; });
  setGameText('focusStatus', message);
  if (focusStartButton) focusStartButton.textContent = 'Main lagi';
}

function startFocusChallenge() {
  if (focusInterval) window.clearInterval(focusInterval);
  focusSecondsRemaining = 20;
  focusScoreValue = 0;
  focusRunning = true;
  setGameText('focusTime', '20');
  setGameText('focusScore', '0');
  setGameText('focusStatus', 'Cari simbol target secepat yang terasa nyaman.');
  if (focusStartButton) focusStartButton.textContent = 'Mulai ulang';
  renderFocusRound();

  focusInterval = window.setInterval(() => {
    focusSecondsRemaining -= 1;
    setGameText('focusTime', String(focusSecondsRemaining));
    if (focusSecondsRemaining <= 0) {
      finishFocusChallenge(`Waktu selesai. Kamu menemukan ${focusScoreValue} target.`);
    }
  }, 1000);
}

function handleFocusChoice(button) {
  if (!focusRunning) return;
  if (button.dataset.symbol === focusTargetSymbol) {
    focusScoreValue += 1;
    setGameText('focusScore', String(focusScoreValue));
    setGameText('focusStatus', 'Tepat. Cari target berikutnya.');
    renderFocusRound();
  } else {
    setGameText('focusStatus', 'Bukan target. Arahkan fokus ke simbol contoh.');
  }
}

function updateBreathingPhase() {
  const secondsIntoCycle = breathingElapsed % 10;
  const breathingOrb = document.getElementById('breathingOrb');
  const inhaling = secondsIntoCycle < 4;
  const phaseRemaining = inhaling ? 4 - secondsIntoCycle : 10 - secondsIntoCycle;

  setGameText('breathingPhase', inhaling ? 'Tarik napas' : 'Embuskan napas');
  setGameText('breathingTime', `${phaseRemaining} detik • ${Math.max(0, 60 - breathingElapsed)} detik tersisa`);
  if (breathingOrb) breathingOrb.classList.toggle('inhale', inhaling);
  if (breathingOrb) breathingOrb.classList.toggle('exhale', !inhaling);
}

function stopBreathingSession(completed = false) {
  if (breathingInterval) window.clearInterval(breathingInterval);
  breathingInterval = null;
  const breathingOrb = document.getElementById('breathingOrb');
  if (breathingOrb) breathingOrb.classList.remove('inhale', 'exhale');
  if (breathingStartButton) breathingStartButton.textContent = completed ? 'Ulangi sesi' : 'Mulai sesi';
  if (completed) {
    setGameText('breathingPhase', 'Sesi selesai');
    setGameText('breathingTime', 'Terima kasih sudah mengambil jeda.');
    setGameText('breathingStatus', `Kamu menyelesaikan 6 siklus dan mendapat ${breathingScoreValue} poin.`);
  }
}

function startBreathingSession() {
  breathingElapsed = 0;
  breathingScoreValue = 0;
  setGameText('breathingScore', '0');
  setGameText('breathingRounds', '0/6');
  setGameText('breathingStatus', 'Ikuti ritme senyamanmu; kamu bisa berhenti kapan saja.');
  if (breathingStartButton) breathingStartButton.textContent = 'Hentikan sesi';
  updateBreathingPhase();

  breathingInterval = window.setInterval(() => {
    breathingElapsed += 1;
    if (breathingElapsed > 0 && breathingElapsed % 10 === 0) {
      breathingScoreValue += 10;
      setGameText('breathingScore', String(breathingScoreValue));
    }
    setGameText('breathingRounds', `${Math.floor(breathingElapsed / 10)}/6`);
    if (breathingElapsed >= 60) {
      stopBreathingSession(true);
      return;
    }
    updateBreathingPhase();
  }, 1000);
}

const mindfulTargets = ['🍃', '🦋', '🐚', '🌼'];
const mindfulDistractors = ['🌿', '🌱', '🍂', '☁️', '🌙', '⭐', '🪨', '🌾'];

function renderMindfulBoard() {
  const board = document.getElementById('mindfulBoard');
  if (!board) return;
  mindfulTargetEmoji = mindfulTargets[Math.floor(Math.random() * mindfulTargets.length)];
  setGameText('mindfulTarget', mindfulTargetEmoji);
  const objects = Array.from({ length: 15 }, () => mindfulDistractors[Math.floor(Math.random() * mindfulDistractors.length)]);
  objects.splice(Math.floor(Math.random() * (objects.length + 1)), 0, mindfulTargetEmoji);
  board.replaceChildren();

  objects.forEach((object, index) => {
    const button = document.createElement('button');
    button.className = 'mindful-object';
    button.type = 'button';
    button.textContent = object;
    button.style.setProperty('--tile-index', String(index));
    button.setAttribute('aria-label', `Objek ${index + 1}`);
    button.disabled = !mindfulRunning;
    button.addEventListener('click', () => {
      if (!mindfulRunning) return;
      if (object === mindfulTargetEmoji) {
        mindfulScoreValue += 10;
        setGameText('mindfulScore', String(mindfulScoreValue));
        setGameText('mindfulStatus', 'Objek ditemukan. Ambil satu napas nyaman, lalu cari lagi.');
        renderMindfulBoard();
      } else {
        setGameText('mindfulStatus', 'Belum tepat. Pelankan perhatian dan coba lagi.');
      }
    });
    board.appendChild(button);
  });
}

function finishMindfulChallenge(message) {
  if (mindfulInterval) window.clearInterval(mindfulInterval);
  mindfulInterval = null;
  mindfulRunning = false;
  document.querySelectorAll('.mindful-object').forEach((button) => { button.disabled = true; });
  setGameText('mindfulStatus', message);
  if (mindfulStartButton) mindfulStartButton.textContent = 'Main lagi';
}

function startMindfulChallenge() {
  if (mindfulInterval) window.clearInterval(mindfulInterval);
  mindfulSecondsRemaining = 30;
  mindfulScoreValue = 0;
  mindfulRunning = true;
  setGameText('mindfulTime', '30');
  setGameText('mindfulScore', '0');
  setGameText('mindfulStatus', 'Temukan objek target tanpa terburu-buru.');
  if (mindfulStartButton) mindfulStartButton.textContent = 'Mulai ulang';
  renderMindfulBoard();

  mindfulInterval = window.setInterval(() => {
    mindfulSecondsRemaining -= 1;
    setGameText('mindfulTime', String(mindfulSecondsRemaining));
    if (mindfulSecondsRemaining <= 0) {
      finishMindfulChallenge(`Selesai. Kamu menemukan ${mindfulScoreValue / 10} objek.`);
    }
  }, 1000);
}

function playPianoNote(context, destination, frequency) {
  const startTime = context.currentTime;
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(0.34, startTime + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.8);
  envelope.connect(destination);

  [
    { multiple: 1, level: 0.68, type: 'triangle', decay: 2.7 },
    { multiple: 2.01, level: 0.2, type: 'sine', decay: 2.05 },
    { multiple: 3.02, level: 0.075, type: 'sine', decay: 1.45 },
    { multiple: 4.04, level: 0.028, type: 'sine', decay: 0.95 },
    { multiple: 5.05, level: 0.012, type: 'sine', decay: 0.62 }
  ].forEach((partial) => {
    const oscillator = context.createOscillator();
    const partialGain = context.createGain();
    oscillator.type = partial.type;
    oscillator.frequency.setValueAtTime(frequency * partial.multiple * (1 + partial.multiple * 0.00004), startTime);
    partialGain.gain.setValueAtTime(partial.level, startTime);
    partialGain.gain.exponentialRampToValueAtTime(0.0001, startTime + partial.decay);
    oscillator.connect(partialGain);
    partialGain.connect(envelope);
    oscillator.start(startTime);
    oscillator.stop(startTime + partial.decay + 0.04);
  });

  const hammerBuffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.035), context.sampleRate);
  const hammerData = hammerBuffer.getChannelData(0);
  for (let index = 0; index < hammerData.length; index += 1) {
    hammerData[index] = (Math.random() * 2 - 1) * (1 - index / hammerData.length);
  }
  const hammer = context.createBufferSource();
  const hammerFilter = context.createBiquadFilter();
  const hammerGain = context.createGain();
  hammer.buffer = hammerBuffer;
  hammerFilter.type = 'bandpass';
  hammerFilter.frequency.value = Math.min(2800, frequency * 7);
  hammerFilter.Q.value = 0.8;
  hammerGain.gain.setValueAtTime(0.012, startTime);
  hammerGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.035);
  hammer.connect(hammerFilter);
  hammerFilter.connect(hammerGain);
  hammerGain.connect(destination);
  hammer.start(startTime);
}

function createPianoReverb(context) {
  const impulseLength = Math.floor(context.sampleRate * 1.7);
  const impulse = context.createBuffer(2, impulseLength, context.sampleRate);

  for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let index = 0; index < impulseLength; index += 1) {
      const progress = index / impulseLength;
      data[index] = (Math.random() * 2 - 1) * Math.pow(1 - progress, 3.2);
    }
  }

  const reverb = context.createConvolver();
  reverb.buffer = impulse;
  return reverb;
}

function toggleMindfulnessAmbience() {
  if (ambienceAudioContext) {
    stopMindfulnessAmbience();
    return;
  }

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    showToast('Audio ambient tidak didukung browser ini');
    return;
  }

  try {
    ambienceAudioContext = new AudioContextConstructor();
    ambienceAudioContext.resume().catch(() => {});
    const filter = ambienceAudioContext.createBiquadFilter();
    const masterGain = ambienceAudioContext.createGain();
    const dryGain = ambienceAudioContext.createGain();
    const wetGain = ambienceAudioContext.createGain();
    const reverb = createPianoReverb(ambienceAudioContext);
    filter.type = 'lowpass';
    filter.frequency.value = 3200;
    filter.Q.value = 0.42;
    dryGain.gain.value = 0.88;
    wetGain.gain.value = 0.14;
    masterGain.gain.setValueAtTime(0.0001, ambienceAudioContext.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(getAmbienceVolumeGain(), ambienceAudioContext.currentTime + 2.4);
    filter.connect(dryGain);
    filter.connect(reverb);
    reverb.connect(wetGain);
    dryGain.connect(masterGain);
    wetGain.connect(masterGain);
    masterGain.connect(ambienceAudioContext.destination);

    const pianoProgression = [
      [261.63, 329.63, 392, 523.25],
      [220, 261.63, 329.63, 440],
      [174.61, 220, 261.63, 349.23],
      [196, 246.94, 293.66, 392]
    ];
    ambienceMasterGain = masterGain;
    let notePosition = 0;
    const playNextNote = () => {
      if (!ambienceAudioContext) return;
      const chord = pianoProgression[Math.floor(notePosition / 4) % pianoProgression.length];
      playPianoNote(ambienceAudioContext, filter, chord[notePosition % chord.length]);
      notePosition += 1;
    };
    playNextNote();
    ambienceProgressionInterval = window.setInterval(playNextNote, 720);

    if (ambienceToggle) {
      ambienceToggle.textContent = 'Matikan Piano Pro';
      ambienceToggle.setAttribute('aria-pressed', 'true');
    }
  } catch (error) {
    if (ambienceAudioContext) ambienceAudioContext.close().catch(() => {});
    ambienceAudioContext = null;
    ambienceMasterGain = null;
    if (ambienceProgressionInterval) window.clearInterval(ambienceProgressionInterval);
    ambienceProgressionInterval = null;
    showToast('Piano Pro tidak dapat dimulai');
  }
}

function getAmbienceVolumeGain() {
  const volume = Number(ambienceVolume ? ambienceVolume.value : 65) / 100;
  return Math.max(0.0001, volume * 0.06);
}

function updateAmbienceVolume() {
  const volume = Number(ambienceVolume ? ambienceVolume.value : 65);
  if (ambienceVolumeValue) ambienceVolumeValue.textContent = `${volume}%`;
  if (ambienceMasterGain && ambienceAudioContext) {
    ambienceMasterGain.gain.setTargetAtTime(getAmbienceVolumeGain(), ambienceAudioContext.currentTime, 0.12);
  }
}

function stopMindfulnessAmbience() {
  if (ambienceProgressionInterval) window.clearInterval(ambienceProgressionInterval);
  ambienceProgressionInterval = null;
  if (ambienceAudioContext) {
    const closingContext = ambienceAudioContext;
    const closingGain = ambienceMasterGain;
    if (closingGain) {
      closingGain.gain.cancelScheduledValues(closingContext.currentTime);
      closingGain.gain.setTargetAtTime(0.0001, closingContext.currentTime, 0.3);
    }
    window.setTimeout(() => closingContext.close().catch(() => {}), 1200);
    ambienceAudioContext = null;
  }
  ambienceMasterGain = null;
  if (ambienceToggle) {
    ambienceToggle.textContent = 'Putar Piano Pro';
    ambienceToggle.setAttribute('aria-pressed', 'false');
  }
}

function parseYouTubeVideoId(rawUrl) {
  try {
    const url = new URL(String(rawUrl || '').trim());
    if (url.protocol !== 'https:') return '';
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0] || '';
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      videoId = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([^/?]+)/)?.[1] || '';
    }

    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : '';
  } catch (error) {
    return '';
  }
}

function stopYouTubeMusic() {
  const wasPlaying = youtubeMusicDock && !youtubeMusicDock.hidden;
  if (youtubeMusicPlayer) {
    youtubeMusicPlayer.replaceChildren();
  }
  if (youtubeMusicDock) {
    youtubeMusicDock.hidden = true;
    youtubeMusicDock.classList.remove('minimized', 'dragging');
    youtubeMusicDock.style.removeProperty('left');
    youtubeMusicDock.style.removeProperty('top');
    youtubeMusicDock.style.removeProperty('right');
    youtubeMusicDock.style.removeProperty('bottom');
  }
  if (youtubeMusicMinimize) {
    youtubeMusicMinimize.textContent = 'Minimalkan';
    youtubeMusicMinimize.setAttribute('aria-expanded', 'true');
  }
  if (youtubeMusicOpen) youtubeMusicOpen.hidden = true;
  if (wasPlaying && youtubeMusicStatus) {
    youtubeMusicStatus.textContent = 'Pemutar dihentikan saat berpindah menu.';
  }
}

function toggleYouTubeDockMinimize() {
  if (!youtubeMusicDock || !youtubeMusicMinimize) return;
  const isMinimized = youtubeMusicDock.classList.toggle('minimized');
  youtubeMusicMinimize.textContent = isMinimized ? 'Perbesar' : 'Minimalkan';
  youtubeMusicMinimize.setAttribute('aria-expanded', String(!isMinimized));
}

function startYouTubeDockDrag(event) {
  if (!youtubeMusicDock || !youtubeMusicDockHandle || event.button !== 0 || event.target.closest('button, a')) return;
  const bounds = youtubeMusicDock.getBoundingClientRect();
  youtubeMusicDragState = {
    pointerId: event.pointerId,
    offsetX: event.clientX - bounds.left,
    offsetY: event.clientY - bounds.top
  };
  youtubeMusicDock.classList.add('dragging');
  youtubeMusicDockHandle.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function moveYouTubeDock(event) {
  if (!youtubeMusicDock || !youtubeMusicDragState || youtubeMusicDragState.pointerId !== event.pointerId) return;
  const bounds = youtubeMusicDock.getBoundingClientRect();
  const maxLeft = Math.max(8, window.innerWidth - bounds.width - 8);
  const maxTop = Math.max(8, window.innerHeight - bounds.height - 8);
  const left = Math.min(maxLeft, Math.max(8, event.clientX - youtubeMusicDragState.offsetX));
  const top = Math.min(maxTop, Math.max(8, event.clientY - youtubeMusicDragState.offsetY));
  youtubeMusicDock.style.left = `${left}px`;
  youtubeMusicDock.style.top = `${top}px`;
  youtubeMusicDock.style.right = 'auto';
  youtubeMusicDock.style.bottom = 'auto';
}

function stopYouTubeDockDrag(event) {
  if (!youtubeMusicDock || !youtubeMusicDragState || youtubeMusicDragState.pointerId !== event.pointerId) return;
  youtubeMusicDragState = null;
  youtubeMusicDock.classList.remove('dragging');
}

function loadYouTubeMusic(event) {
  event.preventDefault();
  const videoId = parseYouTubeVideoId(youtubeMusicUrl ? youtubeMusicUrl.value : '');
  if (!videoId) {
    if (youtubeMusicStatus) youtubeMusicStatus.textContent = 'Link tidak valid. Gunakan link video YouTube HTTPS atau youtu.be.';
    return;
  }

  stopMindfulnessAmbience();
  const player = document.createElement('iframe');
  player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&playsinline=1&rel=0`;
  player.title = 'Musik instrumental dari YouTube';
  player.loading = 'lazy';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.allow = 'encrypted-media; picture-in-picture; web-share';
  player.allowFullscreen = true;
  youtubeMusicPlayer.replaceChildren(player);
  if (youtubeMusicDock) youtubeMusicDock.hidden = false;
  if (youtubeMusicOpen) {
    youtubeMusicOpen.href = `https://www.youtube.com/watch?v=${videoId}`;
    youtubeMusicOpen.hidden = false;
  }
  if (youtubeMusicStatus) youtubeMusicStatus.textContent = 'Tekan play pada dock. Musik tetap berjalan saat berpindah menu. Jika video membatasi embed, buka langsung di YouTube.';
}

function stopAllBrainGames() {
  const wasMemoryRunning = memoryRunning;
  const wasFocusRunning = focusRunning;
  const wasBreathingRunning = Boolean(breathingInterval);
  const wasMindfulRunning = mindfulRunning;

  memoryRunning = false;
  memoryShowingSequence = false;
  clearMemoryPlayback();
  if (wasMemoryRunning) {
    setGameText('memoryStatus', 'Sesi dihentikan saat berpindah menu. Mulai lagi kapan saja.');
    if (memoryStartButton) memoryStartButton.textContent = 'Mulai lagi';
  }

  if (focusInterval) window.clearInterval(focusInterval);
  focusInterval = null;
  focusRunning = false;
  focusChoices.forEach((button) => { button.disabled = true; });
  if (wasFocusRunning) {
    setGameText('focusStatus', 'Sesi dihentikan saat berpindah menu. Mulai lagi kapan saja.');
    setGameText('focusTime', '20');
    if (focusStartButton) focusStartButton.textContent = 'Mulai lagi';
  }

  if (wasBreathingRunning) {
    stopBreathingSession(false);
    setGameText('breathingStatus', 'Sesi dihentikan saat berpindah menu. Bernapas seperti biasa.');
    setGameText('breathingPhase', 'Sesi dijeda');
    setGameText('breathingTime', 'Mulai lagi kapan saja.');
  }

  if (mindfulInterval) window.clearInterval(mindfulInterval);
  mindfulInterval = null;
  mindfulRunning = false;
  document.querySelectorAll('.mindful-object').forEach((button) => { button.disabled = true; });
  if (wasMindfulRunning) {
    setGameText('mindfulStatus', 'Sesi dihentikan saat berpindah menu. Mulai lagi kapan saja.');
    setGameText('mindfulTime', '30');
    if (mindfulStartButton) mindfulStartButton.textContent = 'Mulai lagi';
  }

  stopMindfulnessAmbience();
}

function updateSliderText() {
  stressValue.textContent = `${stressSlider.value}/10`;
}

function pickRecommendations(pool, count, seed) {
  const safePool = Array.isArray(pool) ? pool.filter(Boolean) : [];
  if (safePool.length <= count) return safePool;

  const selected = [];
  const used = new Set();
  let cursor = Math.abs(seed) % safePool.length;

  while (selected.length < count && used.size < safePool.length) {
    if (!used.has(cursor)) {
      selected.push(safePool[cursor]);
      used.add(cursor);
    }
    cursor = (cursor + 1) % safePool.length;
  }

  return selected;
}

function calculateMoodScore(mood, stress, duration, impact, selectedSymptoms) {
  const contributions = {
    mood: moodWeights[mood] ?? 12,
    stress: Math.round(((stress - 1) / 9) * 27),
    symptoms: Math.min(25, Math.round(selectedSymptoms.reduce((sum, symptom) => sum + (symptomWeights[symptom] || 0), 0) / 5)),
    duration: durationWeights[duration] ?? 0,
    impact: impactWeights[impact] ?? 0
  };
  const riskScore = Math.min(100, Math.max(0, Object.values(contributions).reduce((sum, value) => sum + value, 0)));
  const symptomSummary = selectedSymptoms.length
    ? selectedSymptoms.map((symptom) => symptomLabels[symptom] || symptom).join(', ')
    : 'Tidak ada';

  return {
    riskScore,
    factors: [
      `Mood: ${moodDisplayNames[mood] || 'Biasa'} — ${contributions.mood} poin`,
      `Tekanan: ${stress}/10 — ${contributions.stress} poin`,
      `Durasi: ${durationLabels[duration]} — ${contributions.duration} poin`,
      `Dampak aktivitas: ${impactLabels[impact]} — ${contributions.impact} poin`,
      `Gejala: ${symptomSummary} — ${contributions.symptoms} poin`
    ]
  };
}

function classifyResult(score, symptoms, mood, seed = 0, duration = 'today', impact = 'none') {
  const highLoad = score >= 75
    || impact === 'severe'
    || (symptoms.includes('hopeless') && score >= 55)
    || (symptoms.includes('panic') && score >= 60);
  const durationNeedsAttention = ['one_week', 'two_weeks', 'month_plus'].includes(duration);
  const impactNeedsAttention = impact === 'moderate' || impact === 'severe';
  const symptomsNeedAttention = symptoms.some((symptom) => ['sleep', 'social', 'rumination'].includes(symptom));
  const needsAttention = score >= 48 || durationNeedsAttention || impactNeedsAttention || symptomsNeedAttention || symptoms.includes('panic');

  if (highLoad) {
    const recommendationPool = [
      'Pertimbangkan menghubungi konselor kampus atau tenaga profesional untuk membicarakan kondisi ini.',
      'Ceritakan situasi yang kamu alami kepada orang tepercaya dan minta ditemani.',
      'Pilih satu kebutuhan dasar untuk dipenuhi sekarang: tempat aman, air minum, makan, atau istirahat.',
      'Jika kamu merasa tidak aman atau mungkin menyakiti diri, segera hubungi orang tepercaya dan layanan darurat setempat.',
      'Tunda keputusan besar sampai kamu merasa lebih tenang dan mendapat dukungan.'
    ];

    return {
      title: 'Beban saat ini tinggi',
      risk: 'Tinggi',
      badgeClass: 'critical',
      description: 'Gabungan mood, stres, gejala, durasi, dan dampak aktivitas menunjukkan beban check-in yang tinggi hari ini. Ini bukan diagnosis; pertimbangkan dukungan langsung.',
      recommendations: pickRecommendations(recommendationPool, 3, seed + score)
    };
  }

  if (needsAttention) {
    const recommendationPool = [
      'Pecah satu tugas yang terasa berat menjadi langkah kecil untuk 10 menit ke depan.',
      'Ambil jeda singkat dan periksa kebutuhan dasar seperti makan, minum, tidur, atau bergerak.',
      'Jika perubahan tidur, fokus, atau hubungan sosial berlanjut, ceritakan kepada orang tepercaya.',
      'Atur ulang prioritas hari ini dan sisakan waktu pemulihan di antara sesi belajar.',
      'Pertimbangkan layanan konseling kampus jika kondisi ini mengganggu rutinitasmu.'
    ];

    return {
      title: 'Ada faktor yang perlu dipantau',
      risk: 'Waspada',
      badgeClass: 'warning',
      description: 'Jawabanmu menunjukkan satu atau beberapa faktor yang layak dipantau. Amati apakah pola ini berubah dan sesuaikan dukungan yang kamu butuhkan.',
      recommendations: pickRecommendations(recommendationPool, 3, seed + symptoms.length + score)
    };
  }

  if (mood === 'happy' || mood === 'calm') {
    const recommendationPool = [
      'Pertahankan rutinitas yang membantu tidur, makan, dan fokusmu.',
      'Lanjutkan aktivitas yang terasa menenangkan dan bermakna.',
      'Gunakan check-in berkala untuk mengenali perubahan, bukan menilai diri.',
      'Sisihkan waktu untuk bergerak ringan dan beristirahat dari layar.',
      'Catat hal kecil yang berjalan baik hari ini.'
    ];

    return {
      title: 'Relatif stabil saat ini',
      risk: 'Rendah',
      badgeClass: 'neutral',
      description: 'Gabungan jawaban saat ini menunjukkan beban yang relatif ringan. Hasil ini hanya refleksi check-in hari ini dan dapat berubah.',
      recommendations: pickRecommendations(recommendationPool, 3, seed + mood.length)
    };
  }

  return {
    title: 'Pantau perubahan mood',
    risk: 'Waspada',
    badgeClass: 'warning',
    description: 'Mood yang lebih berat patut dicatat. Satu check-in saja tidak cukup untuk menyimpulkan kondisi kesehatan mental.',
    recommendations: pickRecommendations([
      'Catat apa yang terasa paling membebani dan kapan biasanya muncul.',
      'Pilih satu aktivitas ringan yang terasa membantu saat ini.',
      'Bicarakan perasaanmu dengan orang yang kamu percaya.',
      'Coba check-in lagi nanti untuk melihat apakah kondisinya berubah.'
    ], 3, seed + score)
  };
}

function updateUI(result, factors = []) {
  resultTitle.textContent = result.title;
  riskBadge.textContent = result.risk;
  riskBadge.className = `risk-badge ${result.badgeClass}`;
  resultDescription.textContent = result.description;
  recommendations.innerHTML = result.recommendations.map((item) => `<li>${item}</li>`).join('');
  if (scanFactors) {
    scanFactors.replaceChildren();
    factors.forEach((factor) => {
      const item = document.createElement('li');
      item.textContent = factor;
      scanFactors.appendChild(item);
    });
  }
  latestMoodResult = {
    title: result.title,
    risk: result.risk,
    description: result.description
  };
}

function updateWellnessDisplay(riskScore, result) {
  const score = Math.max(0, 100 - Math.round(riskScore));

  document.querySelectorAll('[data-wellness-score]').forEach((element) => {
    element.textContent = `${score}%`;
  });
  document.querySelectorAll('[data-wellness-ring]').forEach((element) => {
    element.style.background = `conic-gradient(#6bd5b0 0 ${score}%, rgba(139, 158, 194, 0.16) ${score}% 100%)`;
  });

  const statusElement = document.getElementById('wellnessStatus');
  const summaryElement = document.getElementById('wellnessSummary');
  const riskElement = document.getElementById('wellnessRiskLevel');
  if (statusElement) statusElement.textContent = result.title;
  if (summaryElement) summaryElement.textContent = result.description;
  if (riskElement) riskElement.textContent = result.risk;
}

function saveAiHistory(entries) {
  setStoredValue(AI_CHAT_HISTORY_KEY, JSON.stringify(entries || []));
}

function loadAiHistory() {
  const raw = getStoredValue(AI_CHAT_HISTORY_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && (item.role === 'user' || item.role === 'assistant') && typeof item.text === 'string')
      .slice(-AI_HISTORY_LIMIT);
  } catch (error) {
    return [];
  }
}

function appendAiMessage(role, text, options = {}) {
  if (!aiMessages) return null;
  const persist = options.persist !== false;

  const item = document.createElement('div');
  item.className = `ai-message ${role}`;
  
  if (options.html) {
    item.innerHTML = text;
  } else {
    item.textContent = text;
  }
  
  aiMessages.appendChild(item);
  
  if (aiMessages) {
    setTimeout(() => {
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }, 10);
  }

  if (persist && (role === 'user' || role === 'assistant')) {
    aiHistory.push({ role, text, ts: Date.now() });
    if (aiHistory.length > AI_HISTORY_LIMIT) {
      aiHistory = aiHistory.slice(-AI_HISTORY_LIMIT);
    }
    saveAiHistory(aiHistory);
  }

  return item;
}

function renderAiHistory() {
  if (!aiMessages) return;
  aiMessages.innerHTML = '';
  aiHistory.forEach((entry) => {
    appendAiMessage(entry.role, entry.text, { persist: false });
  });
}

function clearAiChatHistory() {
  aiHistory = [];
  saveAiHistory(aiHistory);
  if (aiMessages) {
    aiMessages.innerHTML = '';
  }
  appendAiMessage('assistant', '🗑️ Chat dibersihkan! Kita mulai percakapan segar. Ada yang bisa aku bantu?');
}

function streamAssistantReply(fullText) {
  const text = String(fullText || '').trim();
  if (!text) {
    appendAiMessage('assistant', '😅 Maaf, aku belum bisa memberi jawaban saat ini. Coba tanya lagi, ya!');
    return Promise.resolve();
  }

  const node = appendAiMessage('assistant streaming', '', { persist: false });
  if (!node) {
    appendAiMessage('assistant', text);
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let cursor = 0;
    const chunkSize = text.length > 320 ? 4 : 2;
    
    const tick = () => {
      cursor = Math.min(text.length, cursor + chunkSize);
      node.textContent = text.slice(0, cursor);
      
      if (aiMessages) {
        aiMessages.scrollTop = aiMessages.scrollHeight;
      }

      if (cursor < text.length) {
        setTimeout(tick, AI_STREAM_CHAR_DELAY);
        return;
      }

      node.classList.remove('streaming');
      node.classList.add('complete');
      
      aiHistory.push({ role: 'assistant', text, ts: Date.now() });
      if (aiHistory.length > AI_HISTORY_LIMIT) {
        aiHistory = aiHistory.slice(-AI_HISTORY_LIMIT);
      }
      saveAiHistory(aiHistory);
      
      setTimeout(() => {
        addAiQuickReplySuggestions(text);
      }, 300);
      
      resolve();
    };

    tick();
  });
}

function addAiQuickReplySuggestions(lastMessage) {
  if (!aiMessages) return;
  
  const suggestions = generateQuickReplySuggestions(lastMessage);
  if (!suggestions || suggestions.length === 0) return;
  
  const container = document.createElement('div');
  container.className = 'ai-quick-replies';
  
  suggestions.forEach((suggestion) => {
    const btn = document.createElement('button');
    btn.className = 'ai-quick-reply-btn';
    btn.textContent = suggestion;
    btn.addEventListener('click', () => {
      sendAiMessage(suggestion);
      container.remove();
    });
    container.appendChild(btn);
  });
  
  aiMessages.appendChild(container);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function generateQuickReplySuggestions(message) {
  const lowerMsg = message.toLowerCase();
  
  if (lowerMsg.includes('bagaimana') || lowerMsg.includes('gimana') || lowerMsg.includes('cara')) {
    return ['Beri contoh lebih detail', 'Itu susah, ada alternatif?', 'Sudah coba itu'];
  }
  
  if (lowerMsg.includes('kapan') || lowerMsg.includes('berapa') || lowerMsg.includes('jam')) {
    return ['Kalau besok gimana?', 'Butuh bantuan plan?', 'Lanjut percakapan'];
  }
  
  if (lowerMsg.includes('aman') || lowerMsg.includes('bahaya') || lowerMsg.includes('urgent')) {
    return ['Hubungi bantuan', 'Iya, urgent banget', 'Sudah aman sekarang'];
  }
  
  if (lowerMsg.includes('tanya') || lowerMsg.includes('pertanyaan')) {
    return ['Lanjut tanya', 'Paham, terima kasih', 'Ada yang lain'];
  }
  
  return null;
}

function getMoodSnapshot() {
  const score = moodScore ? moodScore.textContent : '-';
  const stress = stressLevel ? stressLevel.textContent : '-';
  return `Snapshot: mood ${score}/100, stres ${stress}, status ${latestMoodResult.risk}.`;
}

function buildAiResponse(userText) {
  return MindBloomLocalAssistant.buildReply(userText, aiHistory);
}

async function requestAiResponseFromBackend(message) {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      message,
      context: {
        snapshot: getMoodSnapshot(),
        latestMoodResult
      },
      history: aiHistory.slice(-12)
    })
  };

  let response;
  try {
    response = await apiFetch('/api/ai/chat', requestOptions);
  } catch (error) {
    backendAuthAvailable = false;
    throw new Error('Backend AI tidak tersedia');
  }

  if (response.status === 404 || response.status === 405 || response.status === 501) {
    backendAuthAvailable = false;
    throw new Error('Endpoint AI belum tersedia');
  }

  let payload = await response.json().catch(() => ({}));

  if (response.status === 403 && /csrf/i.test(String(payload && payload.error ? payload.error : ''))) {
    csrfToken = '';
    await ensureCsrfToken();
    response = await apiFetch('/api/ai/chat', requestOptions);
    payload = await response.json().catch(() => ({}));
  }

  if (!response.ok || !payload.reply) {
    const messageText = payload && payload.error ? payload.error : 'Respon AI server gagal';
    throw new Error(messageText);
  }

  backendAuthAvailable = true;
  return String(payload.reply).trim();
}

async function sendAiMessage(rawText) {
  const text = String(rawText || '').trim();
  if (!text) return;

  if (aiAssistantInput) aiAssistantInput.disabled = true;
  if (aiAssistantSend) aiAssistantSend.disabled = true;

  appendAiMessage('user', text);
  appendAiMessage('assistant typing', '✍️ Sedang pikir...', { persist: false });

  let reply = '';
  let usedFallback = false;

  try {
    if (MindBloomLocalAssistant.isCrisis(text)) {
      reply = buildAiResponse(text);
      showToast('⚠️ Respons keselamatan prioritas tinggi');
    } else if (isGuestSession) {
      reply = buildAiResponse(text);
      usedFallback = true;
    } else {
      reply = await requestAiResponseFromBackend(text);
    }
  } catch (error) {
    const errorMessage = error && error.message ? error.message : '';
    if (/backend ai tidak tersedia|endpoint ai belum tersedia/i.test(errorMessage)) {
      usedFallback = true;
      reply = buildAiResponse(text);
    } else {
      reply = errorMessage || '😅 Asisten AI sedang tidak dapat menjawab. Coba lagi sebentar.';
      showToast(/sesi login/i.test(errorMessage) ? '🔐 Silakan login kembali untuk memakai AI' : '⚠️ Asisten AI gagal merespons');
    }
  }

  if (aiMessages) {
    const typingNode = aiMessages.querySelector('.ai-message.assistant.typing:last-child');
    if (typingNode) typingNode.remove();
  }

  await streamAssistantReply(reply || '😅 Maaf, aku belum bisa memberi jawaban saat ini. Coba tanya lagi, ya!');

  if (usedFallback) {
    showToast('💻 Asisten AI mode lokal aktif');
  }

  if (aiAssistantInput) aiAssistantInput.disabled = false;
  if (aiAssistantSend) aiAssistantSend.disabled = false;
  
  if (aiAssistantInput) aiAssistantInput.focus();
}

function calculateMood() {
  const mood = moodSelect.value;
  const stress = Number(stressSlider.value);
  const duration = moodDurationSelect.value;
  const impact = moodImpactSelect.value;
  const selectedSymptoms = Array.from(form.querySelectorAll('input[type="checkbox"]:checked')).map((box) => box.value);
  const assessment = calculateMoodScore(mood, stress, duration, impact, selectedSymptoms);
  const normalizedScore = assessment.riskScore;
  return {
    mood,
    moodLabel: moodDisplayNames[mood] || 'Biasa',
    stress,
    sleepHours: sleepHoursInput.value === '' ? null : Number(sleepHoursInput.value),
    steps: stepsCountInput.value === '' ? null : Number(stepsCountInput.value),
    sleepSource: sleepHoursInput.value === '' ? null : healthSources.sleep,
    stepsSource: stepsCountInput.value === '' ? null : healthSources.steps,
    duration,
    durationLabel: durationLabels[duration],
    impact,
    impactLabel: impactLabels[impact],
    symptoms: selectedSymptoms.map((symptom) => symptomLabels[symptom] || symptom),
    factors: assessment.factors,
    riskScore: normalizedScore,
    wellnessScore: 100 - normalizedScore
  };
}

function enterApp() {
  splashScreen.classList.remove('active');
  splashScreen.classList.add('hidden');
  loginScreen.classList.add('active');
  if (registerScreen) registerScreen.classList.remove('active');
  appScreen.classList.remove('active');
  showToast('Lanjut ke login');
}

function enterAppAsGuest() {
  isGuestSession = true;
  splashScreen.classList.add('hidden');
  loginScreen.classList.remove('active');
  if (registerScreen) registerScreen.classList.remove('active');
  appScreen.classList.add('active');
  switchScreen('home');
  updateWelcomeName('Tamu');
  updateAuthState();
  showToast('Kamu masuk sebagai tamu');
}

function openRegisterScreen() {
  if (!registerScreen) return;
  loginScreen.classList.remove('active');
  registerScreen.classList.add('active');
  initializeGoogleSignIn();
  if (registerNameInput) registerNameInput.focus();
}

function closeRegisterScreen() {
  if (!registerScreen) return;
  registerScreen.classList.remove('active');
  loginScreen.classList.add('active');
}

function getReadNotificationIds() {
  try {
    const stored = JSON.parse(getStoredValue(NOTIFICATION_READ_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : [];
  } catch (error) {
    return [];
  }
}

function updateNotificationBadge() {
  if (!notificationPanel) return;
  const unreadCount = notificationPanel.querySelectorAll('.notification-item.unread').length;
  if (notifyCount) {
    notifyCount.textContent = String(unreadCount);
    notifyCount.hidden = unreadCount === 0;
  }
  if (notificationSummary) {
    notificationSummary.textContent = unreadCount === 1 ? '1 belum dibaca' : `${unreadCount} belum dibaca`;
  }
}

function applyReadNotificationState() {
  if (!notificationPanel) return;
  const readIds = new Set(getReadNotificationIds());
  notificationPanel.querySelectorAll('[data-notification-id]').forEach((item) => {
    if (readIds.has(item.dataset.notificationId)) item.classList.remove('unread');
  });
  updateNotificationBadge();
}

function markNotificationRead(item) {
  const notificationId = item && item.dataset.notificationId;
  if (!notificationId) return;
  item.classList.remove('unread');
  const readIds = new Set(getReadNotificationIds());
  readIds.add(notificationId);
  setStoredValue(NOTIFICATION_READ_KEY, JSON.stringify(Array.from(readIds)));
  updateNotificationBadge();
}

nextStepBtn.addEventListener('click', () => {
  if (onboardingStep < onboardingSlides.length - 1) {
    updateOnboarding(onboardingStep + 1);
  }
});

prevStepBtn.addEventListener('click', () => {
  if (onboardingStep > 0) {
    updateOnboarding(onboardingStep - 1);
  }
});

stepDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    updateOnboarding(Number(dot.dataset.step));
  });
});

startAppBtn.addEventListener('click', enterApp);
skipIntroBtn.addEventListener('click', () => {
  splashScreen.classList.remove('active');
  splashScreen.classList.add('hidden');
  loginScreen.classList.add('active');
  if (registerScreen) registerScreen.classList.remove('active');
  appScreen.classList.remove('active');
  showToast('Lanjut ke login');
});

loginBtn.addEventListener('click', async () => {
  const currentEmail = normalizeEmail(emailInput ? emailInput.value : '');
  if (!isValidEmail(currentEmail)) {
    showToast('Masukkan email yang valid');
    return;
  }

  const password = passwordInput ? passwordInput.value : '';
  if (!password || password.length < 6) {
    showToast('Password wajib minimal 6 karakter');
    return;
  }

  try {
    let signedInUserName = '';
    const loginResult = await createBackendSessionWithPassword(currentEmail, password);
    signedInUserName = loginResult && loginResult.user && loginResult.user.name ? loginResult.user.name : '';
    const allowed = await verifyDashboardAccess();
    if (!allowed) {
      showToast('Akses dashboard ditolak oleh server');
      return;
    }
    const accountName = signedInUserName || getStoredValue(ACCOUNT_NAME_KEY) || getNameFromEmail(currentEmail);
    isGuestSession = false;
    saveAccount(currentEmail, 'manual', accountName);
    updateWelcomeName(accountName);
    updateAuthState();
  } catch (error) {
    showToast(error.message || 'Login gagal');
    return;
  }

  splashScreen.classList.add('hidden');
  loginScreen.classList.remove('active');
  appScreen.classList.add('active');
  showToast('Login berhasil');
});

if (createAccountBtn) {
  createAccountBtn.addEventListener('click', () => {
    openRegisterScreen();
  showToast('Isi formulir untuk membuat akun MindBloom');
  });
}

if (guestAccessBtn) {
guestAccessBtn.addEventListener('click', enterAppAsGuest);
}

if (guestAuthBtn) {
guestAuthBtn.addEventListener('click', () => {
  appScreen.classList.remove('active');
  loginScreen.classList.add('active');
  if (registerScreen) registerScreen.classList.remove('active');
  showToast('Masuk atau buat akun kapan saja');
});
}

if (backToLoginBtn) {
  backToLoginBtn.addEventListener('click', () => {
    closeRegisterScreen();
  });
}

if (saveAccountBtn) {
  saveAccountBtn.addEventListener('click', async () => {
    if (saveAccountBtn.disabled) return;

    const initialLabel = saveAccountBtn.textContent;
    saveAccountBtn.disabled = true;
    saveAccountBtn.textContent = 'Menyimpan...';

    const fullName = (registerNameInput ? registerNameInput.value : '').trim();
    const email = normalizeEmail(registerEmailInput ? registerEmailInput.value : '');
    const password = registerPasswordInput ? registerPasswordInput.value : '';
    const confirm = registerConfirmInput ? registerConfirmInput.value : '';

    if (!fullName || fullName.length < 3) {
      showToast('Nama lengkap minimal 3 karakter');
      saveAccountBtn.disabled = false;
      saveAccountBtn.textContent = initialLabel;
      return;
    }

    if (!isValidEmail(email)) {
      showToast('Isi email valid (bebas domain email apa saja)');
      saveAccountBtn.disabled = false;
      saveAccountBtn.textContent = initialLabel;
      return;
    }

    if (!password || password.length < 6) {
      showToast('Password akun minimal 6 karakter');
      saveAccountBtn.disabled = false;
      saveAccountBtn.textContent = initialLabel;
      return;
    }

    if (password !== confirm) {
      showToast('Konfirmasi password belum sama');
      saveAccountBtn.disabled = false;
      saveAccountBtn.textContent = initialLabel;
      return;
    }

    try {
      await registerBackendAccount(fullName, email, password);
    } catch (error) {
      showToast(error.message || 'Gagal membuat akun di server');
      saveAccountBtn.disabled = false;
      saveAccountBtn.textContent = initialLabel;
      return;
    }

    if (!saveAccount(email, 'manual', fullName)) {
      showToast('Gagal simpan akun di perangkat ini');
      saveAccountBtn.disabled = false;
      saveAccountBtn.textContent = initialLabel;
      return;
    }

    if (emailInput) emailInput.value = email;
    if (passwordInput) passwordInput.value = password;

    updateAuthState();
    closeRegisterScreen();
    showToast('Akun berhasil dibuat. Silakan masuk');

    saveAccountBtn.disabled = false;
    saveAccountBtn.textContent = initialLabel;
  });
}

if (googleSignInWrap) {
  googleSignInWrap.addEventListener('click', () => {
    if (googleSignInReady) return;
    showToast('Mencoba menghubungkan Google Sign-In...');
    initializeGoogleSignIn();
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    stopYouTubeMusic();
    try {
      const response = await apiFetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error || 'Logout gagal');
      }
      csrfToken = '';
    } catch (error) {
      showToast(error.message || 'Sesi belum berhasil ditutup. Coba lagi.');
      return;
    }

    splashScreen.classList.add('hidden');
    appScreen.classList.remove('active');
    if (registerScreen) registerScreen.classList.remove('active');
    loginScreen.classList.add('active');
    switchScreen('home');
    showToast('Sesi berakhir. Login kembali untuk keamanan');
  });
}

[emailInput, passwordInput].filter(Boolean).forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      loginBtn.click();
    }
  });
});

[registerNameInput, registerEmailInput, registerPasswordInput, registerConfirmInput]
  .filter(Boolean)
  .forEach((input) => {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        saveAccountBtn.click();
      }
    });
  });

if (forgotPasswordBtn) {
  forgotPasswordBtn.addEventListener('click', () => {
    showToast('Hubungi admin layanan MindBloom untuk reset password.');
  });
}

memoryPads.forEach((button) => {
  button.addEventListener('click', () => {
    handleMemoryPadPress(Number(button.dataset.memoryColor));
  });
});

if (memoryStartButton) memoryStartButton.addEventListener('click', startMemoryChallenge);

focusChoices.forEach((button) => {
  button.addEventListener('click', () => handleFocusChoice(button));
});

if (focusStartButton) focusStartButton.addEventListener('click', startFocusChallenge);

if (breathingStartButton) {
  breathingStartButton.addEventListener('click', () => {
    if (breathingInterval) {
      stopBreathingSession(false);
      setGameText('breathingStatus', 'Sesi dihentikan. Kamu bisa mulai lagi kapan saja.');
      return;
    }
    startBreathingSession();
  });
}

if (mindfulStartButton) mindfulStartButton.addEventListener('click', startMindfulChallenge);
if (ambienceToggle) ambienceToggle.addEventListener('click', toggleMindfulnessAmbience);
if (ambienceVolume) ambienceVolume.addEventListener('input', updateAmbienceVolume);
if (youtubeMusicForm) youtubeMusicForm.addEventListener('submit', loadYouTubeMusic);
if (youtubeMusicMinimize) youtubeMusicMinimize.addEventListener('click', toggleYouTubeDockMinimize);
if (youtubeMusicDockHandle) {
  youtubeMusicDockHandle.addEventListener('pointerdown', startYouTubeDockDrag);
  youtubeMusicDockHandle.addEventListener('pointermove', moveYouTubeDock);
  youtubeMusicDockHandle.addEventListener('pointerup', stopYouTubeDockDrag);
  youtubeMusicDockHandle.addEventListener('pointercancel', stopYouTubeDockDrag);
}
if (youtubeMusicStop) youtubeMusicStop.addEventListener('click', stopYouTubeMusic);
updateAmbienceVolume();
renderFocusRound();

navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const screen = button.dataset.target;
    switchScreen(screen);
    animateChartPaths();
    showToast(`Menu ${button.textContent} aktif`);
  });
});

if (wellnessCheckBtn) {
  wellnessCheckBtn.addEventListener('click', () => {
    switchScreen('track');
    if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

quickActionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const label = button.dataset.label;
    const target = button.dataset.target;

    if (label === 'Recovery') {
      switchScreen('home');
      openMetricSheet('recovery');
      showToast('Recovery detail dibuka');
      return;
    }

    if (label === 'Track') {
      switchScreen('track');
      showToast('Track dipilih: lihat grafik mood dan riwayat harian');
      return;
    }

    switchScreen(target);
    showToast(`${label} aktif`);
  });
});

document.querySelectorAll('.service-item button').forEach((button) => {
  button.addEventListener('click', () => {
    const serviceName = button.closest('.service-item').querySelector('strong').textContent.trim();
    showToast(`${serviceName} dibuka`);
  });
});

toggleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('theme-toggle')) {
      return;
    }
    button.classList.toggle('on');
    button.textContent = button.classList.contains('on') ? 'On' : 'Off';
    showToast('Pengaturan privasi diperbarui');
  });
});

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('theme-dark');
  themeToggle.classList.toggle('on', isDark);
  themeToggle.textContent = isDark ? 'On' : 'Off';
  showToast(isDark ? 'Dark mode aktif' : 'Dark mode nonaktif');
});

if (notifyBtn && notificationPanel) {
  notifyBtn.addEventListener('click', () => {
    const shouldOpen = !notificationPanel.classList.contains('show');
    notificationPanel.classList.toggle('show', shouldOpen);
    if (profileSheet) profileSheet.classList.remove('show');
    if (shouldOpen) applyReadNotificationState();
  });
}

if (notificationPanel) {
  notificationPanel.addEventListener('click', (event) => {
    const item = event.target.closest('[data-notification-id]');
    if (!item) return;
    markNotificationRead(item);

    const target = item.dataset.notificationTarget;
    if (target) {
      notificationPanel.classList.remove('show');
      switchScreen(target);
      showToast('Pesan dukungan dibuka');
    } else if (item.tagName === 'A') {
      notificationPanel.classList.remove('show');
    }
  });
}

if (markAllNotificationsRead && notificationPanel) {
  markAllNotificationsRead.addEventListener('click', () => {
    const readIds = new Set(getReadNotificationIds());
    notificationPanel.querySelectorAll('[data-notification-id]').forEach((item) => {
      readIds.add(item.dataset.notificationId);
      item.classList.remove('unread');
    });
    setStoredValue(NOTIFICATION_READ_KEY, JSON.stringify(Array.from(readIds)));
    updateNotificationBadge();
  });
}

document.addEventListener('click', (event) => {
  if (!notificationPanel || !notificationPanel.classList.contains('show')) return;
  if (notificationPanel.contains(event.target) || notifyBtn.contains(event.target)) return;
  notificationPanel.classList.remove('show');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && notificationPanel) notificationPanel.classList.remove('show');
});

if (avatarBtn) {
  avatarBtn.addEventListener('click', () => {
    if (notificationPanel) notificationPanel.classList.remove('show');
    profileSheet.classList.toggle('show');
    showToast(profileSheet.classList.contains('show') ? 'Profil dibuka' : 'Profil ditutup');
  });
}

activityItems.forEach((item) => {
  item.addEventListener('click', () => {
    const title = item.querySelector('strong').textContent.trim();
    const description = (item.dataset.description || '').trim();
    const tips = String(item.dataset.tips || '')
      .split('|')
      .map((tip) => tip.trim())
      .filter(Boolean);

    if (activityExplainerText) {
      activityExplainerText.textContent = description || 'Aktivitas ini membantu menjaga keseimbangan mental harian.';
    }

    if (activityTipsList) {
      if (tips.length > 0) {
        activityTipsList.innerHTML = tips.map((tip) => `<li>${tip}</li>`).join('');
      } else {
        activityTipsList.innerHTML = '<li>Lakukan aktivitas ini secara konsisten agar manfaatnya terasa.</li>';
      }
    }

    showToast(`${title} dipilih. Lihat penjelasan dan tips di bawah.`);
  });
});

if (activityItems.length > 0) {
  activityItems[0].click();
}

if (aiAssistantForm && aiAssistantInput) {
  aiAssistantForm.addEventListener('submit', (event) => {
    event.preventDefault();
    sendAiMessage(aiAssistantInput.value);
    aiAssistantInput.value = '';
  });
}

aiQuickButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const prompt = (button.dataset.prompt || '').trim();
    if (!prompt) return;
    sendAiMessage(prompt);
  });
});

if (aiClearHistoryBtn) {
  aiClearHistoryBtn.addEventListener('click', () => {
    clearAiChatHistory();
    showToast('Riwayat chat AI dibersihkan');
  });
}

if (aiMessages) {
  aiHistory = loadAiHistory();
  if (aiHistory.length > 0) {
    renderAiHistory();
  } else {
    appendAiMessage('assistant', '👋 Halo! Aku MindBloom AI Assistant. Aku di sini untuk bantu kamu dengan:\n\n📚 Rencana belajar & fokus\n😤 Kelola stres & anxietas\n😴 Tips tidur berkualitas\n💪 Recovery harian\n\nAda yang bisa aku bantu?');
  }
}

enablePushBtn.addEventListener('click', () => {
  const active = enablePushBtn.classList.toggle('enabled');
  enablePushBtn.textContent = active ? 'Enabled' : 'Disabled';
  showToast(active ? 'Notifikasi push aktif' : 'Notifikasi push dimatikan');
});

document.querySelectorAll('.metric-tile').forEach((tile) => {
  tile.addEventListener('click', () => {
    const metric = tile.dataset.metric;
    openMetricSheet(metric);
    showToast(`${metric.charAt(0).toUpperCase() + metric.slice(1)} detail dibuka`);
  });

  tile.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const metric = tile.dataset.metric;
      openMetricSheet(metric);
    }
  });
});

if (sheetBackdrop) {
  sheetBackdrop.addEventListener('click', closeMetricSheet);
}

if (closeSheetBtn) {
  closeSheetBtn.addEventListener('click', closeMetricSheet);
}

if (moodTimeline) {
  moodTimeline.addEventListener('click', (event) => {
    const row = event.target.closest('.timeline-item');
    if (!row || row.dataset.hasEntry !== 'true') return;
    showMoodTimelineDetail(row);
    showToast('Detail check-in dibuka');
  });

  moodTimeline.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const row = event.target.closest('.timeline-item');
    if (!row || row.dataset.hasEntry !== 'true') return;
    event.preventDefault();
    showMoodTimelineDetail(row);
    showToast('Detail check-in dibuka');
  });
}

function getMoodInputSignature() {
  const symptoms = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
    .map((input) => input.value)
    .sort();
  return JSON.stringify({
    mood: moodSelect.value,
    stress: Number(stressSlider.value),
    sleepHours: sleepHoursInput.value,
    steps: stepsCountInput.value,
    duration: moodDurationSelect.value,
    impact: moodImpactSelect.value,
    symptoms
  });
}

function invalidateMoodScan() {
  const hadScan = moodScanTimeout !== null;
  if (moodScanTimeout !== null) {
    window.clearTimeout(moodScanTimeout);
    moodScanTimeout = null;
  }
  if (moodScanButton) {
    moodScanButton.disabled = false;
    moodScanButton.classList.remove('is-scanning');
    moodScanButton.textContent = 'Scan dan simpan check-in';
  }
  if (hadScan && moodScanStatus) {
    moodScanStatus.textContent = 'Jawaban berubah. Scan ulang untuk menyimpan check-in.';
  }
}

stressSlider.addEventListener('input', updateSliderText);
sleepHoursInput.addEventListener('input', () => { healthSources.sleep = null; healthInputVersion += 1; });
stepsCountInput.addEventListener('input', () => { healthSources.steps = null; healthInputVersion += 1; });
const healthPlatform = window.Capacitor && window.Capacitor.getPlatform();
if (healthPlatform === 'ios' || healthPlatform === 'android') {
  const healthName = healthPlatform === 'ios' ? 'Apple Health' : 'Health Connect';
  healthImportSection.hidden = false;
  healthImportButton.textContent = `Impor dari ${healthName}`;
  healthImportButton.addEventListener('click', async () => {
    if ((sleepHoursInput.value !== '' || stepsCountInput.value !== '') &&
        !window.confirm('Impor dapat mengganti angka tidur dan langkah yang sudah diisi. Lanjutkan?')) return;
    const inputVersion = healthInputVersion;
    healthImportButton.disabled = true;
    healthImportStatus.textContent = `Meminta izin dan membaca ${healthName}...`;
    try {
      const plugin = window.Capacitor.Plugins.MindBloomHealth;
      if (!plugin) throw new Error(`Integrasi ${healthName} tidak tersedia pada versi aplikasi ini.`);
      const data = await plugin.read();
      if (healthInputVersion !== inputVersion) {
        healthImportStatus.textContent = 'Isian berubah saat impor; tidak ada angka yang diganti. Coba impor lagi.';
        return;
      }
      if (!data || !data.readAt || Number.isNaN(Date.parse(data.readAt))) throw new Error(`Waktu impor ${healthName} tidak valid.`);
      const imported = [];
      const invalid = [];
      if (data.sleepHours != null) {
        if (typeof data.sleepHours === 'number' && Number.isFinite(data.sleepHours) && data.sleepHours >= 0 && data.sleepHours <= 24) {
          sleepHoursInput.value = String(Number(data.sleepHours.toFixed(1)));
          healthSources.sleep = { name: healthName, readAt: data.readAt };
          imported.push('tidur');
        } else invalid.push('tidur');
      }
      if (data.steps != null) {
        if (typeof data.steps === 'number' && Number.isFinite(data.steps) && data.steps >= 0 && data.steps <= 100000) {
          stepsCountInput.value = String(Math.round(data.steps));
          healthSources.steps = { name: healthName, readAt: data.readAt };
          imported.push('langkah');
        } else invalid.push('langkah');
      }
      invalidateMoodScan();
      healthImportStatus.textContent = `${imported.length ? `Diimpor: ${imported.join(' dan ')}. Tinjau lalu scan untuk menyimpan. ` : ''}${invalid.length ? `Angka ${invalid.join(' dan ')} di luar batas formulir. ` : ''}${imported.length < 2 ? `Sebagian atau seluruh data tidak tersedia; periksa data dan akses di ${healthName}. Isian lain tidak diubah.` : ''}`;
    } catch (error) {
      healthImportStatus.textContent = `Impor gagal: ${error.message || 'kesalahan tidak diketahui'}`;
    } finally {
      healthImportButton.disabled = false;
    }
  });
}
form.addEventListener('input', invalidateMoodScan);
form.addEventListener('change', invalidateMoodScan);

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (moodScanButton.disabled) return;
    if (healthSources.steps && getLocalDateKey(new Date(healthSources.steps.readAt)) !== getLocalDateKey(new Date())) {
      moodScanStatus.textContent = 'Data langkah berasal dari hari sebelumnya. Impor ulang atau ubah angka secara manual sebelum scan.';
      return;
    }
    const inputSignature = getMoodInputSignature();
    moodScanButton.disabled = true;
    moodScanButton.classList.add('is-scanning');
    moodScanButton.textContent = 'Memindai jawaban...';
    moodScanStatus.textContent = 'Menganalisis mood, stres, dan gejala yang dipilih.';

    moodScanTimeout = window.setTimeout(() => {
      moodScanTimeout = null;
      moodScanButton.disabled = false;
      moodScanButton.classList.remove('is-scanning');
      moodScanButton.textContent = 'Scan dan simpan check-in';

      if (inputSignature !== getMoodInputSignature()) {
        moodScanStatus.textContent = 'Jawaban berubah saat dipindai. Scan ulang untuk melihat hasil terbaru.';
        return;
      }

      const checkIn = calculateMood();
      if (!saveMoodCheckIn(checkIn)) return;
      moodScanStatus.textContent = `Tersimpan: ${moodDisplayNames[checkIn.mood]} · wellness ${checkIn.wellnessScore}%.`;
      showToast('Check-in mood tersimpan');
    }, 420);
});

updateSliderText();
updateHomeGreeting();
window.setInterval(updateHomeGreeting, 60_000);
renderMoodChart();
renderCheckInIndicators();
applyReadNotificationState();
animateChartPaths();
updateOnboarding(0);
updateAuthState();

getSessionUser().then((user) => {
  if (!user) return;

  if (user.email && emailInput) emailInput.value = user.email;
  if (user.email) saveAccount(normalizeEmail(user.email), user.provider || 'manual', user.name || '');
  isGuestSession = false;
  updateAuthState();
  updateWelcomeName(user.name || getNameFromEmail(user.email || ''));

  splashScreen.classList.add('hidden');
  if (registerScreen) registerScreen.classList.remove('active');
  loginScreen.classList.remove('active');
  appScreen.classList.add('active');
});

ensureCsrfToken();

window.addEventListener('load', () => {
  if (registerScreen && registerScreen.classList.contains('active')) {
    initializeGoogleSignIn();
  }
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installAppBtn && !window.matchMedia('(display-mode: standalone)').matches) {
    installAppBtn.hidden = false;
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (installAppBtn) installAppBtn.hidden = true;
  showToast('MindBloom berhasil dipasang');
});

if (installAppBtn) {
  installAppBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installAppBtn.hidden = true;
    if (choice.outcome === 'dismissed') showToast('Kamu bisa memasang MindBloom kapan saja dari browser');
  });
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .catch((error) => console.error('[MindBloom] Service worker registration failed:', error));
}
