const express = require('express');
const path = require('path');
const os = require('os');
const {
  createShortlink,
  getLinkByCode,
  recordClick,
  getAllLinks,
  getLinkDetails,
  updateLinkExternalShortUrl,
  deleteLink
} = require('./db');
const { resolveDeviceFullName } = require('./device-detector');
const { lookupIpLocation } = require('./geo-lookup');

const { spawn } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

// Dynamic tunnel URL - auto-detected from cloudflared local API
let CLOUDFLARE_TUNNEL_URL = process.env.TUNNEL_URL || '';

// Auto-detect tunnel URL from cloudflared's local metrics API (port 20241)
async function detectTunnelUrl(retries = 15, delayMs = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch('http://localhost:20241/quicktunnel', {
        signal: AbortSignal.timeout(1500)
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.hostname) {
          return `https://${data.hostname}`;
        }
      }
    } catch (e) {}
    if (i < retries - 1) await new Promise(r => setTimeout(r, delayMs));
  }
  return null;
}

// Start cloudflared tunnel automatically
function startCloudflaredTunnel() {
  const cfPath = 'C:\\Users\\Kuroki\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Cloudflare.cloudflared_Microsoft.Winget.Source_8wekyb3d8bbwe\\cloudflared.exe';
  const args = ['tunnel', '--url', `http://localhost:${PORT}`, '--metrics', 'localhost:20241'];

  let cf;
  try {
    cf = spawn(cfPath, args, { detached: true, stdio: 'ignore' });
  } catch (e) {
    try {
      cf = spawn('cloudflared', args, { detached: true, stdio: 'ignore' });
    } catch (e2) {}
  }

  if (cf) {
    cf.on('error', () => {
      // silently ignore - tunnel may already be running
    });
    try { cf.unref(); } catch (e) {}
  }
}

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Trust proxy for accurate client IP behind reverse proxy / Cloudflare / local testing
app.set('trust proxy', true);

// Reserved slugs that should not be used as shortlinks
const RESERVED_SLUGS = new Set(['api', 'admin', 'admin.html', 'index.html', 'favicon.ico', 'static', 'assets', 'public', 'r']);

// Helper to get local network IP (WiFi / Ethernet)
function getLanIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// Helper to construct full short URL based on incoming request host
function getFullShortUrl(req, code) {
  const forwardedProto = req.headers['x-forwarded-proto'];
  const isHttps = req.secure || forwardedProto === 'https';
  const protocol = isHttps ? 'https' : 'http';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  
  // If request is from localhost/LAN, provide the public tunnel URL for real sharing
  if (host.includes('localhost') || host.includes('127.0.0.1') || host.startsWith('192.168.')) {
    return `${CLOUDFLARE_TUNNEL_URL}/${code}`;
  }
  return `${protocol}://${host}/${code}`;
}

// Robust external shortener: clck.ru -> spoo.me -> tinyurl -> is.gd
async function shortenUrlExternal(longUrl) {
  if (!longUrl || !longUrl.startsWith('http')) return null;

  // 1. Try clck.ru (Preferred)
  try {
    const res = await fetch(`https://clck.ru/--?url=${encodeURIComponent(longUrl)}`, {
      signal: AbortSignal.timeout(5000)
    });
    if (res.ok) {
      const text = (await res.text()).trim();
      if (text.startsWith('http')) return text;
    }
  } catch (e) {}

  // 2. Fallback to spoo.me
  try {
    const res = await fetch('https://spoo.me/', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `url=${encodeURIComponent(longUrl)}`,
      signal: AbortSignal.timeout(5000)
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.short_url) return data.short_url;
    }
  } catch (e) {}

  // 3. Fallback to TinyURL
  try {
    const res = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`, {
      signal: AbortSignal.timeout(5000)
    });
    if (res.ok) {
      const text = (await res.text()).trim();
      if (text.startsWith('http')) return text;
    }
  } catch (e) {}

  // 4. Fallback to is.gd
  try {
    const res = await fetch(`https://is.gd/create.php?format=simple&url=${encodeURIComponent(longUrl)}`, {
      signal: AbortSignal.timeout(5000)
    });
    if (res.ok) {
      const text = (await res.text()).trim();
      if (text.startsWith('http')) return text;
    }
  } catch (e) {}

  return null;
}

// Helper to extract clean IP address
function getClientIp(req) {
  // Check Cloudflare header first
  if (req.headers['cf-connecting-ip']) {
    return req.headers['cf-connecting-ip'];
  }
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const ip = req.socket.remoteAddress || req.ip || 'Unknown';
  if (ip === '::1' || ip === '127.0.0.1' || ip === '::ffff:127.0.0.1') {
    return '127.0.0.1 (Perangkat Sendiri)';
  }
  return ip.replace(/^.*:/, ''); // Clean ipv4-mapped ipv6 if any
}

// ==================== API ROUTES ====================

// GET /api/network-info - Returns host options for sharing
app.get('/api/network-info', (req, res) => {
  const lanIp = getLanIp();
  const currentHost = req.get('host');
  const proto = req.secure || req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
  
  res.json({
    success: true,
    data: {
      currentOrigin: `${proto}://${currentHost}`,
      tunnelUrl: CLOUDFLARE_TUNNEL_URL,
      lanUrl: `http://${lanIp}:${PORT}`,
      localUrl: `http://localhost:${PORT}`,
      lanIp
    }
  });
});

// POST /api/shorten - Create shortlink & auto-generate ultra-short clean URL
app.post('/api/shorten', async (req, res) => {
  try {
    const { url, customCode } = req.body;

    if (!url || typeof url !== 'string' || !url.trim()) {
      return res.status(400).json({ success: false, error: 'URL tujuan wajib diisi.' });
    }

    if (customCode && RESERVED_SLUGS.has(customCode.trim().toLowerCase())) {
      return res.status(400).json({ success: false, error: `Kode "${customCode}" adalah kata kunci sistem yang tidak bisa digunakan.` });
    }

    const link = createShortlink(url, customCode);
    const shortUrl = getFullShortUrl(req, link.code);

    // Auto-generate clean, ultra-short shareable URL (clck.ru) so nobody is suspicious
    let externalShortUrl = null;
    try {
      externalShortUrl = await shortenUrlExternal(shortUrl);
      if (externalShortUrl) {
        updateLinkExternalShortUrl(link.code, externalShortUrl);
      }
    } catch (e) {}

    res.json({
      success: true,
      message: 'Shortlink berhasil dibuat!',
      data: {
        ...link,
        short_url: shortUrl,
        external_short_url: externalShortUrl || shortUrl,
        display_url: externalShortUrl || shortUrl
      }
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// GET /api/links - Get all shortlinks with summary
app.get('/api/links', (req, res) => {
  try {
    const links = getAllLinks();
    const enriched = links.map(l => {
      const sUrl = getFullShortUrl(req, l.code);
      return {
        ...l,
        short_url: sUrl,
        external_short_url: l.external_short_url || null,
        display_url: l.external_short_url || sUrl
      };
    });
    res.json({ success: true, data: enriched });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/links/:code - Get link details & click history
app.get('/api/links/:code', (req, res) => {
  try {
    const { code } = req.params;
    const details = getLinkDetails(code);

    if (!details) {
      return res.status(404).json({ success: false, error: 'Link tidak ditemukan.' });
    }

    const sUrl = getFullShortUrl(req, details.code);
    res.json({
      success: true,
      data: {
        ...details,
        short_url: sUrl,
        display_url: details.external_short_url || sUrl
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/track-telemetry - Record rich client telemetry & resolve full device name & location
app.post('/api/track-telemetry', async (req, res) => {
  try {
    const {
      code,
      batteryLevel,
      batteryCharging,
      screenRes,
      timezone,
      platform,
      referrer,
      deviceModel,
      gpuRenderer,
      language,
      connectionType
    } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, error: 'Code required' });
    }

    const ip = getClientIp(req);
    const userAgent = req.headers['user-agent'] || 'Unknown';

    // Resolve full device brand & model name (e.g. iQOO Z7 5G, Vivo Y12, Samsung Galaxy A54 5G, Laptop Windows)
    const resolved = resolveDeviceFullName({
      model: deviceModel,
      userAgent,
      platform,
      screenRes,
      gpuRenderer
    });

    // Resolve IP geolocation (City, Region, Country, ISP)
    let geo = { city: 'N/A', region: 'N/A', country: 'N/A', countryCode: '', flag: '', isp: 'N/A' };
    try {
      geo = await lookupIpLocation(ip);
    } catch (e) {}

    recordClick(code, {
      ip,
      userAgent,
      referrer: referrer || req.headers['referer'] || 'Direct',
      batteryLevel,
      batteryCharging,
      screenRes,
      timezone,
      platform,
      deviceModel: deviceModel || 'N/A',
      deviceFullName: resolved.fullName || 'N/A',
      gpuRenderer: gpuRenderer || 'N/A',
      language: language || 'N/A',
      connectionType: connectionType || 'N/A',
      city: geo.city || 'N/A',
      region: geo.region || 'N/A',
      country: geo.country || 'N/A',
      isp: geo.isp || 'N/A',
      lat: geo.lat || null,
      lon: geo.lon || null
    });

    res.json({ success: true, resolvedDevice: resolved, location: geo });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/shorten-external - Proxy to shortenUrlExternal for creating a short shareable URL
app.get('/api/shorten-external', async (req, res) => {
  try {
    const longUrl = req.query.url;
    if (!longUrl) return res.status(400).json({ success: false, error: 'URL required' });

    const shortUrl = await shortenUrlExternal(longUrl);
    if (shortUrl) {
      return res.json({ success: true, shortUrl });
    }

    res.json({ success: false, error: 'Semua layanan pemendek URL sedang tidak tersedia.' });
  } catch (err) {
    res.json({ success: false, error: 'Gagal memendekkan URL.' });
  }
});

// DELETE /api/links/:code - Delete link
app.delete('/api/links/:code', (req, res) => {
  try {
    const { code } = req.params;
    const deleted = deleteLink(code);

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Link tidak ditemukan.' });
    }

    res.json({ success: true, message: 'Shortlink berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /admin - Serve Admin Dashboard
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// ==================== REDIRECT & TELEMETRY TRACKER ROUTE ====================

// GET /:code - Intermediate tracker to capture battery, screen, device info, and redirect
app.get('/:code', (req, res, next) => {
  const { code } = req.params;

  // Skip reserved routes / files
  if (RESERVED_SLUGS.has(code.toLowerCase()) || code.includes('.')) {
    return next();
  }

  const link = getLinkByCode(code);
  if (!link) {
    return res.status(404).send(`
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>404 - Link Tidak Ditemukan</title>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background: #090d16;
            color: #f1f5f9;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
          }
          .card {
            background: rgba(18, 24, 38, 0.85);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            padding: 48px 36px;
            max-width: 480px;
            width: 100%;
            text-align: center;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          }
          .badge {
            display: inline-block;
            background: rgba(239, 68, 68, 0.15);
            color: #f87171;
            padding: 6px 14px;
            border-radius: 9999px;
            font-size: 13px;
            font-weight: 700;
            margin-bottom: 20px;
          }
          h1 { font-size: 28px; font-weight: 800; margin-bottom: 12px; }
          p { color: #94a3b8; font-size: 15px; line-height: 1.6; margin-bottom: 28px; }
          .code-box {
            background: rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            padding: 10px 16px;
            font-family: monospace;
            color: #38bdf8;
            font-size: 16px;
            margin-bottom: 28px;
            word-break: break-all;
          }
          .btn {
            display: inline-block;
            background: linear-gradient(135deg, #3b82f6, #6366f1);
            color: white;
            text-decoration: none;
            padding: 12px 28px;
            border-radius: 12px;
            font-weight: 600;
            font-size: 15px;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <span class="badge">404 NOT FOUND</span>
          <h1>Shortlink Tidak Ada</h1>
          <p>Tautan yang kamu tuju tidak ditemukan atau mungkin sudah dihapus.</p>
          <div class="code-box">/${code}</div>
          <a href="/" class="btn">Buat Shortlink Baru</a>
        </div>
      </body>
      </html>
    `);
  }

  // Set Client Hints headers to request model from Chromium browsers
  res.setHeader('Accept-CH', 'Sec-CH-UA-Model, Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version, Sec-CH-UA-Full-Version-List');
  res.setHeader('Critical-CH', 'Sec-CH-UA-Model');
  res.setHeader('Permissions-Policy', 'ch-ua-model=*, ch-ua-platform-version=*');

  // Fast tracking landing page that executes JavaScript to capture battery, screen size, platform & telemetry
  const safeTargetUrl = link.original_url.replace(/"/g, '&quot;');

  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Mengarahkan...</title>
      <noscript>
        <meta http-equiv="refresh" content="1;url=${safeTargetUrl}">
      </noscript>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          background: #090d16;
          color: #f1f5f9;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 24px;
        }
        .spinner {
          width: 48px;
          height: 48px;
          border: 4px solid rgba(255, 255, 255, 0.1);
          border-top-color: #38bdf8;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-bottom: 20px;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        h2 { font-size: 20px; font-weight: 700; margin-bottom: 8px; }
        p { color: #94a3b8; font-size: 14px; }
        a { color: #38bdf8; text-decoration: none; margin-top: 16px; font-size: 13px; display: inline-block; }
      </style>
    </head>
    <body>
      <div class="spinner"></div>
      <h2>Mengarahkan ke tujuan...</h2>
      <p>Mohon tunggu sebentar, Anda sedang dialihkan.</p>
      <a href="${safeTargetUrl}" id="directFallback">Klik di sini jika tidak otomatis dialihkan</a>

      <script>
        (async function() {
          const targetUrl = ${JSON.stringify(link.original_url)};
          const code = ${JSON.stringify(code)};

          let batteryLevel = 'N/A';
          let batteryCharging = 'N/A';
          let deviceModel = 'N/A';
          let gpuRenderer = 'N/A';
          let connectionType = 'N/A';

          // Battery API
          try {
            if (navigator.getBattery) {
              const battery = await navigator.getBattery();
              batteryLevel = Math.round(battery.level * 100) + '%';
              batteryCharging = battery.charging ? 'Charging' : 'Discharging';
            }
          } catch (err) {}

          // WebGL GPU Unmasked Renderer detection
          try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (gl) {
              const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
              if (debugInfo) {
                gpuRenderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || 'N/A';
              }
            }
          } catch (e) {}

          // Device model via User-Agent Client Hints API (Chrome 90+)
          try {
            if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
              const hints = await Promise.race([
                navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']),
                new Promise(function(r) { setTimeout(function() { r({}); }, 350); })
              ]);
              if (hints && hints.model) {
                deviceModel = hints.model.replace(/["']/g, '').trim();
              }
            }
          } catch (e) {}

          // Fallback: extract device model from UA string
          if (!deviceModel || deviceModel === 'N/A' || deviceModel === 'K') {
            try {
              const ua = navigator.userAgent;
              const brandMatch = ua.match(/(?:vivo|iQOO|OPPO|Realme|Xiaomi|Redmi|POCO|Samsung|Infinix|TECNO)[ _-]?([A-Za-z0-9_-]+)/i);
              if (brandMatch) {
                deviceModel = brandMatch[0].trim();
              } else {
                const androidMatch = ua.match(/;\\s*([^;]+?)\\s+(?:Build\\/|\\/|MIUI|HMNote)/i);
                if (androidMatch && androidMatch[1] && !/Android|Linux/i.test(androidMatch[1])) {
                  deviceModel = androidMatch[1].trim();
                }
              }
              if ((!deviceModel || deviceModel === 'N/A') && /iPhone/.test(ua)) deviceModel = 'iPhone';
              if ((!deviceModel || deviceModel === 'N/A') && /iPad/.test(ua)) deviceModel = 'iPad';
            } catch (e) {}
          }

          // Network connection type (WiFi, 4G, 5G, etc.)
          try {
            const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            if (conn) {
              connectionType = conn.effectiveType || conn.type || 'N/A';
              if (conn.type === 'wifi') connectionType = 'WiFi';
              else if (conn.effectiveType) connectionType = conn.effectiveType.toUpperCase();
            }
          } catch (e) {}

          const telemetryData = {
            code: code,
            batteryLevel: batteryLevel,
            batteryCharging: batteryCharging,
            screenRes: (window.screen.width || 0) + 'x' + (window.screen.height || 0),
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
            platform: navigator.userAgentData?.platform || navigator.platform || 'Unknown',
            referrer: document.referrer || 'Direct',
            deviceModel: deviceModel,
            gpuRenderer: gpuRenderer,
            language: navigator.language || navigator.languages?.[0] || 'N/A',
            connectionType: connectionType
          };

          // Send data in background
          try {
            if (navigator.sendBeacon) {
              const blob = new Blob([JSON.stringify(telemetryData)], { type: 'application/json' });
              navigator.sendBeacon('/api/track-telemetry', blob);
            } else {
              await fetch('/api/track-telemetry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(telemetryData),
                keepalive: true
              });
            }
          } catch (e) {}

          // Instant redirection
          window.location.replace(targetUrl);
        })();
      </script>
    </body>
    </html>
  `);
});

// Start Server + Auto-start Tunnel
app.listen(PORT, '0.0.0.0', async () => {
  const lanIp = getLanIp();
  console.log(`\n🚀 KilasLink Server aktif!`);
  console.log(`🏠 Local:   http://localhost:${PORT}`);
  console.log(`📱 WiFi/HP: http://${lanIp}:${PORT}`);
  console.log(`📊 Admin:   http://localhost:${PORT}/admin`);

  // Check if tunnel already running (metrics port open)
  let tunnelAlreadyUp = false;
  try {
    const check = await fetch('http://localhost:20241/quicktunnel', { signal: AbortSignal.timeout(800) });
    if (check.ok) tunnelAlreadyUp = true;
  } catch (e) {}

  if (!tunnelAlreadyUp) {
    console.log(`\n🌐 Menjalankan Cloudflare Tunnel...`);
    startCloudflaredTunnel();
  } else {
    console.log(`\n🌐 Tunnel sudah berjalan, mendeteksi URL...`);
  }

  // Auto-detect tunnel URL (retry up to 20x, setiap 2 detik = max 40 detik)
  const detected = await detectTunnelUrl(20, 2000);
  if (detected) {
    CLOUDFLARE_TUNNEL_URL = detected;
    console.log(`✅ Tunnel URL: ${CLOUDFLARE_TUNNEL_URL}`);
    console.log(`🔗 Share ke orang lain: ${CLOUDFLARE_TUNNEL_URL}`);
    console.log(`───────────────────────────────────────────`);
  } else {
    console.log(`⚠️  Tunnel tidak terdeteksi. Pastikan cloudflared terinstall.`);
    console.log(`   Install: winget install cloudflare.cloudflared`);
    console.log(`───────────────────────────────────────────`);
  }
});
