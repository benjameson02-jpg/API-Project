const axios = require('axios');

const REGION = process.env.BLIZZARD_REGION || 'us';
const TOKEN_URL = `https://${REGION}.battle.net/oauth/token`;
const API_BASE = `https://${REGION}.api.blizzard.com/hearthstone`;

let cachedToken = null;
let tokenExpiry = null;

async function getAccessToken() {
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  const response = await axios.post(
    TOKEN_URL,
    new URLSearchParams({ grant_type: 'client_credentials' }),
    {
      auth: {
        username: process.env.BLIZZARD_CLIENT_ID,
        password: process.env.BLIZZARD_CLIENT_SECRET,
      },
    }
  );

  cachedToken = response.data.access_token;
  // Expire 60 seconds before actual expiry to be safe
  tokenExpiry = Date.now() + (response.data.expires_in - 60) * 1000;
  return cachedToken;
}

async function apiRequest(path, params = {}) {
  const token = await getAccessToken();
  const response = await axios.get(`${API_BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { locale: 'en_US', ...params },
  });
  return response.data;
}

/**
 * Search for cards by name.
 * @param {string} name
 * @returns {Promise<object>}
 */
async function searchCards(name) {
  return apiRequest('/cards', { textFilter: name, pageSize: 5 });
}

/**
 * Get a single card by its slug or numeric ID.
 * @param {string|number} idOrSlug
 * @returns {Promise<object>}
 */
async function getCard(idOrSlug) {
  return apiRequest(`/cards/${idOrSlug}`);
}

/**
 * Get a random card (fetches page 1 and picks a random entry).
 * @returns {Promise<object>}
 */
async function getRandomCard() {
  const data = await apiRequest('/cards', {
    pageSize: 500,
    type: 'minion,spell,weapon',
    collectible: 1,
  });
  const cards = data.cards || [];
  return cards[Math.floor(Math.random() * cards.length)];
}

/**
 * List all card classes (heroes).
 * @returns {Promise<object>}
 */
async function getClasses() {
  return apiRequest('/metadata/classes');
}

/**
 * List cards for a specific class.
 * @param {string} className  e.g. "mage", "warrior"
 * @returns {Promise<object>}
 */
async function getCardsByClass(className) {
  return apiRequest('/cards', {
    class: className,
    collectible: 1,
    pageSize: 10,
    sort: 'manaCost:asc',
  });
}

/**
 * Get all available card sets.
 * @returns {Promise<object>}
 */
async function getCardSets() {
  return apiRequest('/metadata/sets');
}

module.exports = {
  searchCards,
  getCard,
  getRandomCard,
  getClasses,
  getCardsByClass,
  getCardSets,
};
