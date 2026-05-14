const { login, logout, validateToken } = require('../src/auth');

test('login returns a token', () => {
  const result = login('admin', 'password123');
  expect(result.token).toBeDefined();
  expect(result.user).toBe('admin');
});

test('login throws if credentials missing', () => {
  expect(() => login('', '')).toThrow('Missing credentials');
});

test('logout returns success', () => {
  const result = logout('sometoken');
  expect(result.success).toBe(true);
});

test('validateToken returns false for empty token', () => {
  expect(validateToken('')).toBe(false);
});
