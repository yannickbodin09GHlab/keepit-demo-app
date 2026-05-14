function getStats() {
  return {
    users: 42,
    backups: 128,
    lastBackup: new Date().toISOString()
  };
}

module.exports = { getStats };
