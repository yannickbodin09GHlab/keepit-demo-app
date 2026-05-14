const { getStats, getSystemInfo, getBackupHistory } = require('../src/dashboard');

test('getStats returns expected fields', () => {
  const stats = getStats();
  expect(stats.users).toBe(42);
  expect(stats.backups).toBe(128);
  expect(stats.status).toBe('healthy');
  expect(stats.storage).toBeDefined();
});

test('getSystemInfo returns platform info', () => {
  const info = getSystemInfo();
  expect(info.platform).toBeDefined();
  expect(info.memory).toBeDefined();
  expect(info.uptime).toBeDefined();
});

test('getBackupHistory returns 5 entries', () => {
  const history = getBackupHistory();
  expect(history.length).toBe(5);
});

test('getBackupHistory contains failed backup', () => {
  const history = getBackupHistory();
  const failed = history.filter(b => b.status === 'failed');
  expect(failed.length).toBe(1);
});
