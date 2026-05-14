const os = require('os');

function getStats() {
  return {
    users: 42,
    backups: 128,
    lastBackup: new Date().toISOString(),
    storage: {
      used: '24.5 GB',
      available: '975.5 GB',
      total: '1 TB'
    },
    status: 'healthy'
  };
}

function getSystemInfo() {
  return {
    platform: os.platform(),
    memory: `${Math.round(os.freemem() / 1024 / 1024)} MB free`,
    uptime: `${Math.round(os.uptime() / 3600)} hours`
  };
}

function getBackupHistory() {
  return [
    { id: 1, date: '2024-01-15T10:00:00Z', size: '2.3 GB', status: 'success' },
    { id: 2, date: '2024-01-16T10:00:00Z', size: '2.4 GB', status: 'success' },
    { id: 3, date: '2024-01-17T10:00:00Z', size: '2.5 GB', status: 'success' },
    { id: 4, date: '2024-01-18T10:00:00Z', size: '2.3 GB', status: 'failed' },
    { id: 5, date: '2024-01-19T10:00:00Z', size: '2.6 GB', status: 'success' }
  ];
}

module.exports = { getStats, getSystemInfo, getBackupHistory };
