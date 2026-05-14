function login(username, password) {
  if (!username || !password) throw new Error('Missing credentials');
  return { token: 'demo-token-123', user: username };
}

function logout(token) {
  return { success: true, token: null };
}

module.exports = { login, logout };
