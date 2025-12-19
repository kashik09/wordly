// DOM Elements
const form = document.getElementById('searchForm');
const wordInput = document.getElementById('wordInput');
const statusEl = document.getElementById('status');
const errorEl = document.getElementById('error');
const resultBody = document.getElementById('resultBody');

// API Configuration
const API_BASE = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

// Initialize app
init();

function init() {
  form.addEventListener('submit', onSearchSubmit);
}

async function onSearchSubmit(e) {
  e.preventDefault();
  const word = wordInput.value.trim();

  if (!word) {
    showError('Please enter a word');
    return;
  }

  resetMessages();
  setLoading(true, `Searching "${word}"...`);

  try {
    const data = await fetchWord(word);
    console.log('Word data:', data);
    setLoading(false, 'Done.');
  } catch (err) {
    setLoading(false, '');
    showError(err.message || 'Something went wrong.');
  }
}

async function fetchWord(word) {
  const res = await fetch(`${API_BASE}${encodeURIComponent(word)}`);

  if (!res.ok) {
    let detail = 'Word not found.';
    try {
      const body = await res.json();
      if (body && body.message) detail = body.message;
    } catch (_) {}
    throw new Error(detail);
  }

  return res.json();
}

function resetMessages() {
  statusEl.textContent = '';
  errorEl.textContent = '';
}

function setLoading(isLoading, message) {
  statusEl.textContent = message || '';
  form.querySelector('button[type="submit"]').disabled = isLoading;
}

function showError(msg) {
  errorEl.textContent = msg;
  statusEl.textContent = '';
}
