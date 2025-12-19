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

function onSearchSubmit(e) {
  e.preventDefault();
  const word = wordInput.value.trim();

  if (!word) {
    showError('Please enter a word');
    return;
  }

  console.log('Searching for:', word);
}

function showError(msg) {
  errorEl.textContent = msg;
  statusEl.textContent = '';
}
