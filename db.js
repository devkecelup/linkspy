const Database = require('better-sqlite3');
const path = require('path');
const crypto = require('crypto');

// Initialize database
const dbPath = path.join(__dirname, 'shortlinks.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrency and performance
db.pragma('journal_mode = WAL');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    original_url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    clicks INTEGER DEFAULT 0,
    last_clicked_at DATETIME
  );

  CREATE TABLE IF NOT EXISTS clicks_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    link_id INTEGER NOT NULL,
    clicked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    ip_address TEXT,
    user_agent TEXT,
    referrer TEXT,
    battery_level TEXT DEFAULT 'N/A',
    battery_charging TEXT DEFAULT 'N/A',
    screen_res TEXT DEFAULT 'N/A',
    timezone TEXT DEFAULT 'N/A',
    platform TEXT DEFAULT 'N/A',
    device_model TEXT DEFAULT 'N/A',
    language TEXT DEFAULT 'N/A',
    connection_type TEXT DEFAULT 'N/A',
    FOREIGN KEY (link_id) REFERENCES links(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_links_code ON links(code);
  CREATE INDEX IF NOT EXISTS idx_clicks_link_id ON clicks_history(link_id);
  CREATE INDEX IF NOT EXISTS idx_clicks_clicked_at ON clicks_history(clicked_at);
`);

// Auto-migrate new columns for links if table already existed
const existingLinkCols = db.pragma('table_info(links)').map(c => c.name);
if (!existingLinkCols.includes('external_short_url')) {
  try {
    db.exec('ALTER TABLE links ADD COLUMN external_short_url TEXT');
  } catch (e) {}
}

// Auto-migrate new columns for clicks_history if table already existed
const existingColumns = db.pragma('table_info(clicks_history)').map(c => c.name);
const neededCols = [
  { name: 'battery_level', type: 'TEXT DEFAULT "N/A"' },
  { name: 'battery_charging', type: 'TEXT DEFAULT "N/A"' },
  { name: 'screen_res', type: 'TEXT DEFAULT "N/A"' },
  { name: 'timezone', type: 'TEXT DEFAULT "N/A"' },
  { name: 'platform', type: 'TEXT DEFAULT "N/A"' },
  { name: 'device_model', type: 'TEXT DEFAULT "N/A"' },
  { name: 'device_full_name', type: 'TEXT DEFAULT "N/A"' },
  { name: 'gpu_renderer', type: 'TEXT DEFAULT "N/A"' },
  { name: 'language', type: 'TEXT DEFAULT "N/A"' },
  { name: 'connection_type', type: 'TEXT DEFAULT "N/A"' },
  { name: 'city', type: 'TEXT DEFAULT "N/A"' },
  { name: 'region', type: 'TEXT DEFAULT "N/A"' },
  { name: 'country', type: 'TEXT DEFAULT "N/A"' },
  { name: 'isp', type: 'TEXT DEFAULT "N/A"' },
  { name: 'lat', type: 'REAL' },
  { name: 'lon', type: 'REAL' }
];

for (const col of neededCols) {
  if (!existingColumns.includes(col.name)) {
    try {
      db.exec(`ALTER TABLE clicks_history ADD COLUMN ${col.name} ${col.type}`);
    } catch (e) {
      // Column may already exist
    }
  }
}

/**
 * Generate a random alphanumeric code
 */
function generateRandomCode(length = 5) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const bytes = crypto.randomBytes(length);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[bytes[i] % chars.length];
  }
  return result;
}

/**
 * Create a new shortlink
 */
function createShortlink(originalUrl, customCode = null) {
  let cleanUrl = originalUrl.trim();
  if (!/^https?:\/\//i.test(cleanUrl)) {
    cleanUrl = 'https://' + cleanUrl;
  }

  if (customCode && customCode.trim()) {
    const cleanCode = customCode.trim();
    if (!/^[a-zA-Z0-9_-]{2,20}$/.test(cleanCode)) {
      throw new Error('Kode kustom hanya boleh berisi huruf, angka, - atau _, panjang 2-20 karakter.');
    }

    const checkStmt = db.prepare('SELECT id FROM links WHERE code = ?');
    const existing = checkStmt.get(cleanCode);
    if (existing) {
      throw new Error(`Kode "${cleanCode}" sudah digunakan.`);
    }

    const insertStmt = db.prepare('INSERT INTO links (code, original_url) VALUES (?, ?)');
    const info = insertStmt.run(cleanCode, cleanUrl);
    return getLinkById(info.lastInsertRowid);
  }

  // Auto-generate unique short code (4 chars for shorter links)
  let attempts = 0;
  while (attempts < 10) {
    const code = generateRandomCode(4);
    try {
      const insertStmt = db.prepare('INSERT INTO links (code, original_url) VALUES (?, ?)');
      const info = insertStmt.run(code, cleanUrl);
      return getLinkById(info.lastInsertRowid);
    } catch (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        attempts++;
      } else {
        throw err;
      }
    }
  }

  throw new Error('Gagal menghasilkan kode unik, coba lagi.');
}

function getLinkByCode(code) {
  return db.prepare('SELECT * FROM links WHERE code = ?').get(code);
}

function getLinkById(id) {
  return db.prepare('SELECT * FROM links WHERE id = ?').get(id);
}

/**
 * Record a click event with full telemetry
 */
function recordClick(code, data) {
  const link = getLinkByCode(code);
  if (!link) return null;

  const now = new Date().toISOString();

  const updateLinkStmt = db.prepare('UPDATE links SET clicks = clicks + 1, last_clicked_at = ? WHERE id = ?');

  const insertClickStmt = db.prepare(`
    INSERT INTO clicks_history (
      link_id, clicked_at, ip_address, user_agent, referrer,
      battery_level, battery_charging, screen_res, timezone, platform,
      device_model, device_full_name, gpu_renderer, language, connection_type,
      city, region, country, isp, lat, lon
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const trackTransaction = db.transaction(() => {
    updateLinkStmt.run(now, link.id);
    insertClickStmt.run(
      link.id,
      now,
      data.ip || 'Unknown',
      data.userAgent || 'Unknown',
      data.referrer || 'Direct',
      data.batteryLevel || 'N/A',
      data.batteryCharging || 'N/A',
      data.screenRes || 'N/A',
      data.timezone || 'N/A',
      data.platform || 'N/A',
      data.deviceModel || 'N/A',
      data.deviceFullName || 'N/A',
      data.gpuRenderer || 'N/A',
      data.language || 'N/A',
      data.connectionType || 'N/A',
      data.city || 'N/A',
      data.region || 'N/A',
      data.country || 'N/A',
      data.isp || 'N/A',
      data.lat != null ? data.lat : null,
      data.lon != null ? data.lon : null
    );
  });

  trackTransaction();
  return link.original_url;
}

function updateLinkExternalShortUrl(code, externalUrl) {
  return db.prepare('UPDATE links SET external_short_url = ? WHERE code = ?').run(externalUrl, code);
}

function getAllLinks(limit = 100) {
  return db.prepare('SELECT * FROM links ORDER BY id DESC LIMIT ?').all(limit);
}

function getLinkDetails(code) {
  const link = getLinkByCode(code);
  if (!link) return null;

  const history = db.prepare(`
    SELECT * FROM clicks_history WHERE link_id = ? ORDER BY id DESC LIMIT 200
  `).all(link.id);

  return { ...link, history };
}

function deleteLink(code) {
  const link = getLinkByCode(code);
  if (!link) return false;

  const removeTx = db.transaction(() => {
    db.prepare('DELETE FROM clicks_history WHERE link_id = ?').run(link.id);
    db.prepare('DELETE FROM links WHERE id = ?').run(link.id);
  });

  removeTx();
  return true;
}

module.exports = {
  db,
  createShortlink,
  getLinkByCode,
  getLinkById,
  recordClick,
  updateLinkExternalShortUrl,
  getAllLinks,
  getLinkDetails,
  deleteLink
};
