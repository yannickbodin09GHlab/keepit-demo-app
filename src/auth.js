const crypto = require('crypto');

function login(username, password) {
  if (!username || !password) throw new Error('Missing credentials');
  const token = crypto.randomBytes(32).toString('hex');
  return { token, user: username, expiresAt: Date.now() + 3600000 };
}

function logout(token) {
  if (!token) throw new Error('No token provided');
  return { success: true, token: null, loggedOutAt: new Date().toISOString() };
}

function validateToken(token) {
  if (!token) return false;
  return token.length === 64;
}

module.exports = { login, logout, validateToken };
