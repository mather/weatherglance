// WeatherGlance App Logic

const STORAGE_KEY = 'weatherglance_settings';
const LANG_KEY = 'weatherglance_lang';

// Translations
const translations = {
  en: {
    settings: 'Settings',
    yourLocation: 'Your location',
    loading: 'Loading…',
    high: 'High',
    low: 'Low',
    humidity: 'Humidity',
    wind: 'Wind',
    addKey: 'Add your OpenWeather API key in Settings →',
    fetching: 'Fetching weather…',
    updated: 'Updated ',
    via: 'via OpenWeather',
    reqFailed: 'Request failed',
    netErr: 'Network error',
    geoUnsup: 'Geolocation not supported',
    geoDenied: 'Location permission denied',
    modalTitle: 'Settings',
    apiKeyLabel: 'OpenWeather API Key',
    apiKeyPh: 'paste your api key',
    getKey: 'Get a free key →',
    lat: 'Latitude',
    lon: 'Longitude',
    useLoc: '↳ Use my current location',
    units: 'Units',
    cancel: 'Cancel',
    save: 'Save & Refresh'
  },
  ja: {
    settings: '設定',
    yourLocation: '現在地',
    loading: '読み込み中…',
    high: '最高',
    low: '最低',
    humidity: '湿度',
    wind: '風速',
    addKey: '設定でAPIキーを追加してください →',
    fetching: '天気を取得中…',
    updated: '更新 ',
    via: 'OpenWeather提供',
    reqFailed: 'リクエストに失敗しました',
    netErr: 'ネットワークエラー',
    geoUnsup: '位置情報を取得できません',
    geoDenied: '位置情報が拒否されました',
    modalTitle: '設定',
    apiKeyLabel: 'OpenWeather APIキー',
    apiKeyPh: 'APIキーを貼り付け',
    getKey: '無料キーを取得 →',
    lat: '緯度',
    lon: '経度',
    useLoc: '↳ 現在地を使用',
    units: '単位',
    cancel: 'キャンセル',
    save: '保存して更新'
  }
};

// App State
let state = {
  apiKey: '',
  lat: '',
  lon: '',
  units: 'imperial', // 'imperial' or 'metric'
  lang: 'ja',
  weatherData: null,
  updatedAt: null,
  status: 'setup' // 'setup', 'loading', 'ready', 'error'
};

// DOM Elements
const elements = {
  cityName: document.getElementById('cityName'),
  tempValue: document.getElementById('tempValue'),
  tempUnit: document.getElementById('tempUnit'),
  conditionIcon: document.getElementById('conditionIcon'),
  conditionLabel: document.getElementById('conditionLabel'),
  highLabel: document.getElementById('highLabel'),
  highValue: document.getElementById('highValue'),
  highUnit: document.getElementById('highUnit'),
  lowLabel: document.getElementById('lowLabel'),
  lowValue: document.getElementById('lowValue'),
  lowUnit: document.getElementById('lowUnit'),
  humidityLabel: document.getElementById('humidityLabel'),
  humidityValue: document.getElementById('humidityValue'),
  windLabel: document.getElementById('windLabel'),
  windValue: document.getElementById('windValue'),
  windUnit: document.getElementById('windUnit'),
  notice: document.getElementById('notice'),
  meta: document.getElementById('meta'),

  // Controls
  jaBtn: document.getElementById('jaBtn'),
  enBtn: document.getElementById('enBtn'),
  settingsBtn: document.getElementById('settingsBtn'),

  // Modal
  modalOverlay: document.getElementById('modalOverlay'),
  modal: document.getElementById('modal'),
  modalTitle: document.getElementById('modalTitle'),
  closeBtn: document.getElementById('closeBtn'),
  apiKeyInput: document.getElementById('apiKeyInput'),
  apiKeyLabel: document.getElementById('apiKeyLabel'),
  getKeyLink: document.getElementById('getKeyLink'),
  latInput: document.getElementById('latInput'),
  latLabel: document.getElementById('latLabel'),
  lonInput: document.getElementById('lonInput'),
  lonLabel: document.getElementById('lonLabel'),
  locationBtn: document.getElementById('locationBtn'),
  unitsLabel: document.getElementById('unitsLabel'),
  fBtn: document.getElementById('fBtn'),
  cBtn: document.getElementById('cBtn'),
  cancelBtn: document.getElementById('cancelBtn'),
  saveBtn: document.getElementById('saveBtn')
};

// Utility Functions
function round(value) {
  return (value == null || isNaN(value)) ? '—' : Math.round(value);
}

function getTranslation(key) {
  return translations[state.lang][key] || translations.ja[key];
}

function updateLanguage() {
  // Update language buttons
  elements.jaBtn.classList.toggle('active', state.lang === 'ja');
  elements.enBtn.classList.toggle('active', state.lang === 'en');

  // Update all text content
  elements.settingsBtn.textContent = getTranslation('settings');
  elements.modalTitle.textContent = getTranslation('modalTitle');
  elements.apiKeyLabel.textContent = getTranslation('apiKeyLabel');
  elements.apiKeyInput.placeholder = getTranslation('apiKeyPh');
  elements.getKeyLink.textContent = getTranslation('getKey');
  elements.latLabel.textContent = getTranslation('lat');
  elements.lonLabel.textContent = getTranslation('lon');
  elements.locationBtn.textContent = getTranslation('useLoc');
  elements.unitsLabel.textContent = getTranslation('units');
  elements.cancelBtn.textContent = getTranslation('cancel');
  elements.saveBtn.textContent = getTranslation('save');

  // Update stat labels
  elements.highLabel.textContent = getTranslation('high');
  elements.lowLabel.textContent = getTranslation('low');
  elements.humidityLabel.textContent = getTranslation('humidity');
  elements.windLabel.textContent = getTranslation('wind');
}

function saveSettings() {
  const settings = {
    apiKey: state.apiKey,
    lat: state.lat,
    lon: state.lon,
    units: state.units
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  localStorage.setItem(LANG_KEY, state.lang);
}

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const lang = localStorage.getItem(LANG_KEY);

    if (lang === 'ja' || lang === 'en') {
      state.lang = lang;
    }

    if (saved) {
      const settings = JSON.parse(saved);
      if (settings.apiKey && settings.lat !== '' && settings.lat != null && settings.lon !== '' && settings.lon != null) {
        state.apiKey = settings.apiKey;
        state.lat = String(settings.lat);
        state.lon = String(settings.lon);
        state.units = settings.units || 'imperial';
        return true;
      }
    }
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
  return false;
}

// Weather API
async function fetchWeather() {
  if (!state.apiKey || state.lat === '' || state.lon === '') {
    state.status = 'setup';
    updateUI();
    return;
  }

  state.status = 'loading';
  updateUI();

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(state.lat)}&lon=${encodeURIComponent(state.lon)}&appid=${encodeURIComponent(state.apiKey)}&units=${state.units}&lang=${state.lang}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      state.status = 'error';
      state.errorMessage = data.message || getTranslation('reqFailed');
      updateUI();
      return;
    }

    state.status = 'ready';
    state.weatherData = data;
    state.updatedAt = Date.now();
    updateUI();
  } catch (error) {
    state.status = 'error';
    state.errorMessage = getTranslation('netErr');
    updateUI();
  }
}

// UI Update
function updateUI() {
  const isImperial = state.units === 'imperial';
  const scale = isImperial ? 'F' : 'C';
  const windUnitText = isImperial ? 'mph' : 'm/s';

  // Update temperature units
  elements.tempUnit.textContent = `°${scale}`;
  elements.highUnit.textContent = `°${scale}`;
  elements.lowUnit.textContent = `°${scale}`;
  elements.windUnit.textContent = windUnitText;

  if (state.status === 'ready' && state.weatherData) {
    const data = state.weatherData;
    const coords = `${state.lat}°, ${state.lon}°`;

    // City name
    elements.cityName.textContent = data.name || coords;

    // Temperature
    elements.tempValue.textContent = round(data.main?.temp);

    // Condition
    const weather = data.weather?.[0];
    if (weather) {
      const description = weather.description || '';
      elements.conditionLabel.textContent = description.charAt(0).toUpperCase() + description.slice(1);

      if (weather.icon) {
        elements.conditionIcon.src = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`;
        elements.conditionIcon.style.display = 'block';
      }
    }

    // Stats
    elements.highValue.innerHTML = round(data.main?.temp_max) + elements.highUnit.outerHTML;
    elements.lowValue.innerHTML = round(data.main?.temp_min) + elements.lowUnit.outerHTML;
    elements.humidityValue.textContent = round(data.main?.humidity) + '%';
    elements.windValue.innerHTML = round(data.wind?.speed) + elements.windUnit.outerHTML;

    // Footer
    const timeStr = state.updatedAt ? new Date(state.updatedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '';
    elements.notice.textContent = getTranslation('updated') + timeStr;
    elements.notice.classList.remove('error');
    elements.meta.textContent = `${coords} · ${getTranslation('via')}`;

  } else if (state.status === 'loading') {
    elements.cityName.textContent = getTranslation('loading');
    elements.notice.textContent = getTranslation('fetching');
    elements.notice.classList.remove('error');

  } else if (state.status === 'error') {
    elements.notice.textContent = state.errorMessage || getTranslation('reqFailed');
    elements.notice.classList.add('error');

  } else {
    // Setup state
    elements.cityName.textContent = getTranslation('yourLocation');
    elements.notice.textContent = getTranslation('addKey');
    elements.notice.classList.remove('error');
    elements.meta.textContent = `— · ${getTranslation('via')}`;
  }

  updateLanguage();
}

// Modal Functions
function openSettings() {
  // Populate modal with current values
  elements.apiKeyInput.value = state.apiKey;
  elements.latInput.value = state.lat;
  elements.lonInput.value = state.lon;

  elements.fBtn.classList.toggle('active', state.units === 'imperial');
  elements.cBtn.classList.toggle('active', state.units === 'metric');

  elements.modalOverlay.classList.remove('hidden');
}

function closeSettings() {
  elements.modalOverlay.classList.add('hidden');
}

function saveFromModal() {
  state.apiKey = elements.apiKeyInput.value.trim();
  state.lat = elements.latInput.value.trim();
  state.lon = elements.lonInput.value.trim();

  saveSettings();
  closeSettings();
  fetchWeather();
}

function useMyLocation() {
  if (!navigator.geolocation) {
    state.status = 'error';
    state.errorMessage = getTranslation('geoUnsup');
    updateUI();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      elements.latInput.value = position.coords.latitude.toFixed(4);
      elements.lonInput.value = position.coords.longitude.toFixed(4);
    },
    () => {
      state.status = 'error';
      state.errorMessage = getTranslation('geoDenied');
      updateUI();
    }
  );
}

function setLanguage(lang) {
  state.lang = lang;
  saveSettings();
  updateLanguage();

  // Re-fetch weather to get translated descriptions
  if (state.status === 'ready' || state.status === 'loading') {
    fetchWeather();
  }
}

// Event Listeners
elements.settingsBtn.addEventListener('click', openSettings);
elements.closeBtn.addEventListener('click', closeSettings);
elements.cancelBtn.addEventListener('click', closeSettings);
elements.saveBtn.addEventListener('click', saveFromModal);
elements.locationBtn.addEventListener('click', useMyLocation);

elements.modalOverlay.addEventListener('click', (e) => {
  if (e.target === elements.modalOverlay) {
    closeSettings();
  }
});

elements.modal.addEventListener('click', (e) => {
  e.stopPropagation();
});

elements.fBtn.addEventListener('click', () => {
  state.units = 'imperial';
  elements.fBtn.classList.add('active');
  elements.cBtn.classList.remove('active');
});

elements.cBtn.addEventListener('click', () => {
  state.units = 'metric';
  elements.cBtn.classList.add('active');
  elements.fBtn.classList.remove('active');
});

elements.jaBtn.addEventListener('click', () => setLanguage('ja'));
elements.enBtn.addEventListener('click', () => setLanguage('en'));

// Initialize
function init() {
  const hasSettings = loadSettings();
  updateLanguage();

  if (hasSettings) {
    fetchWeather();
  } else {
    updateUI();
  }

  // Refresh weather every 10 minutes
  setInterval(() => {
    if (state.status === 'ready') {
      fetchWeather();
    }
  }, 10 * 60 * 1000);
}

init();
