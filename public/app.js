// ==================== SHORTLINK CLIENT LOGIC & SVG SYSTEM ====================

// ============= SVG ICON LIBRARY (ZERO EMOJIS) =============
const SVG_ICONS = {
  lightning: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  link: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  qr: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  smartphone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  laptop: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  desktop: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  tablet: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  wifi: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  tower: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M12 2v18"/><path d="m5 12 7-7 7 7"/><path d="m8 16 4-4 4 4"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  browser: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="8" x2="22" y2="8"/><line x1="6" y1="5.5" x2="6.01" y2="5.5"/><line x1="9" y1="5.5" x2="9.01" y2="5.5"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  display: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  battery: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="10" x2="23" y2="14"/></svg>`,
  batteryBolt: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="10" x2="23" y2="14"/><path d="m11 8-3 5h4l-1 3 4-5h-4z" fill="currentColor"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  inbox: `<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  spinner: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="spin-icon"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>`
};

// ============= TOAST NOTIFICATIONS =============
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? SVG_ICONS.check : SVG_ICONS.alert;
  toast.innerHTML = `<span style="display:inline-flex;align-items:center;">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function createToastContainer() {
  const c = document.createElement('div');
  c.id = 'toastContainer';
  c.className = 'toast-container';
  document.body.appendChild(c);
  return c;
}

// ============= CLIPBOARD =============
async function copyToClipboard(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Link berhasil disalin!', 'success');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = `${SVG_ICONS.check} Disalin!`;
      btn.classList.add('copied');
      setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 2000);
    }
  } catch { showToast('Gagal menyalin.', 'error'); }
}

// ============= AUTO-SHORTEN VIA EXTERNAL API =============
async function shortenAndCopy(longUrl, btn) {
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = `Memendekkan...`;
    btn.disabled = true;
    try {
      const res = await fetch(`/api/shorten-external?url=${encodeURIComponent(longUrl)}`);
      const data = await res.json();
      if (data.success && data.shortUrl) {
        await navigator.clipboard.writeText(data.shortUrl);
        showToast(`Link pendek disalin: ${data.shortUrl}`, 'success');
        btn.innerHTML = `${SVG_ICONS.check} Disalin!`;
        btn.classList.add('copied');
        setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); btn.disabled = false; }, 2500);
        return;
      }
    } catch {}
    // Fallback: copy the original URL
    await navigator.clipboard.writeText(longUrl);
    showToast('Link langsung disalin.', 'success');
    btn.innerHTML = orig;
    btn.disabled = false;
  }
}

// ============= DATE FORMAT =============
function formatDate(isoString) {
  if (!isoString) return '-';
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return isoString;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

// ============= GPU CLEANER =============
function cleanGpuRenderer(gpu) {
  if (!gpu || gpu === 'N/A') return 'Standard WebGL';
  return gpu
    .replace(/^ANGLE \(/i, '')
    .replace(/,\s*(?:OpenGL ES|Direct3D|Vulkan).*$/i, '')
    .replace(/\)$/, '')
    .trim();
}

// ============= DEVICE BRAND & MODEL DATABASE =============
const CLIENT_KNOWN_MODELS = [
  // iQOO
  { pattern: /I2218/i, name: 'iQOO Z7 Pro 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2208/i, name: 'iQOO Z7 Pro 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2207/i, name: 'iQOO Z7 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2213/i, name: 'iQOO Z7x 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2214/i, name: 'iQOO Neo 7 Pro 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2220/i, name: 'iQOO 12 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2302/i, name: 'iQOO Z9 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2217/i, name: 'iQOO Z9x 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /^I22[0-9]{2}/i, name: (m) => `iQOO Z7/Neo Series (${m})`, brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2011/i, name: 'iQOO 7', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2012/i, name: 'iQOO 7 Legend', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2126/i, name: 'iQOO 9 Pro', brand: 'iQOO', type: 'smartphone' },
  { pattern: /I2127/i, name: 'iQOO 9T', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2254[A-Z]?/i, name: 'iQOO 11 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2307[A-Z]?/i, name: 'iQOO 12 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2405[A-Z]?/i, name: 'iQOO 13 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2324[A-Z]?/i, name: 'iQOO Neo 9 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2230EA/i, name: 'iQOO Neo 7 SE', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2231[A-Z]?/i, name: 'iQOO Neo 7', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2232[A-Z]?/i, name: 'iQOO Neo 7 Racing', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2136[A-Z]?/i, name: 'iQOO Neo 6', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2144[A-Z]?/i, name: 'iQOO 9', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2141[A-Z]?/i, name: 'iQOO 8 Pro', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2188[A-Z]?/i, name: 'iQOO 10', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2361[A-Z]?/i, name: 'iQOO Z9 5G', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2352[A-Z]?/i, name: 'iQOO Z9 Turbo', brand: 'iQOO', type: 'smartphone' },
  { pattern: /V2354[A-Z]?/i, name: 'iQOO Z9x', brand: 'iQOO', type: 'smartphone' },
  { pattern: /^iQOO/i, name: (m) => m, brand: 'iQOO', type: 'smartphone' },

  // Vivo
  { pattern: /(?:vivo\s+)?1904/i, name: 'Vivo Y12', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1906/i, name: 'Vivo Y11', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1901/i, name: 'Vivo Y15', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1902/i, name: 'Vivo Y17', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1907/i, name: 'Vivo S1', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1919/i, name: 'Vivo V17', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1920/i, name: 'Vivo V17 Pro', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?1935/i, name: 'Vivo Y30', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?2007/i, name: 'Vivo V20', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?2018/i, name: 'Vivo V20 SE', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?2023/i, name: 'Vivo Y20', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?2026/i, name: 'Vivo Y12s', brand: 'Vivo', type: 'smartphone' },
  { pattern: /(?:vivo\s+)?2038/i, name: 'Vivo Y20s', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2109/i, name: 'Vivo Y21', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2111/i, name: 'Vivo Y21s', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2120/i, name: 'Vivo Y15s', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2134/i, name: 'Vivo V23e', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2140/i, name: 'Vivo Y21T', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2158/i, name: 'Vivo Y01', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2166/i, name: 'Vivo Y35', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2202/i, name: 'Vivo Y22', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2205/i, name: 'Vivo V25 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2225/i, name: 'Vivo V27e', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2230/i, name: 'Vivo V27 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2246/i, name: 'Vivo Y36 4G/5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2250/i, name: 'Vivo V27 Pro 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2310/i, name: 'Vivo V29 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2312/i, name: 'Vivo V29e 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2318/i, name: 'Vivo V30 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2320/i, name: 'Vivo V30 Pro 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2327/i, name: 'Vivo Y27 4G/5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2343/i, name: 'Vivo Y17s', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2348/i, name: 'Vivo Y28 4G/5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2359/i, name: 'Vivo V40 5G', brand: 'Vivo', type: 'smartphone' },
  { pattern: /V2413/i, name: 'Vivo V40 Lite', brand: 'Vivo', type: 'smartphone' },
  { pattern: /^vivo/i, name: (m) => m, brand: 'Vivo', type: 'smartphone' },

  // Samsung
  { pattern: /SM-A546[A-Z]?/i, name: 'Samsung Galaxy A54 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A556[A-Z]?/i, name: 'Samsung Galaxy A55 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A346[A-Z]?/i, name: 'Samsung Galaxy A34 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A356[A-Z]?/i, name: 'Samsung Galaxy A35 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A14[56][A-Z]?/i, name: 'Samsung Galaxy A14', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A15[56][A-Z]?/i, name: 'Samsung Galaxy A15', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A245[A-Z]?/i, name: 'Samsung Galaxy A24', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A256[A-Z]?/i, name: 'Samsung Galaxy A25 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A528[A-Z]?/i, name: 'Samsung Galaxy A52s 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A52[56][A-Z]?/i, name: 'Samsung Galaxy A52', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-A736[A-Z]?/i, name: 'Samsung Galaxy A73 5G', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S911[A-Z]?/i, name: 'Samsung Galaxy S23', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S916[A-Z]?/i, name: 'Samsung Galaxy S23+', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S918[A-Z]?/i, name: 'Samsung Galaxy S23 Ultra', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S921[A-Z]?/i, name: 'Samsung Galaxy S24', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S926[A-Z]?/i, name: 'Samsung Galaxy S24+', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S928[A-Z]?/i, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S901[A-Z]?/i, name: 'Samsung Galaxy S22', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S906[A-Z]?/i, name: 'Samsung Galaxy S22+', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-S908[A-Z]?/i, name: 'Samsung Galaxy S22 Ultra', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-G99[0168][A-Z]?/i, name: 'Samsung Galaxy S21 / FE', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-F946[A-Z]?/i, name: 'Samsung Galaxy Z Fold 5', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-F956[A-Z]?/i, name: 'Samsung Galaxy Z Fold 6', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-F731[A-Z]?/i, name: 'Samsung Galaxy Z Flip 5', brand: 'Samsung', type: 'smartphone' },
  { pattern: /SM-F741[A-Z]?/i, name: 'Samsung Galaxy Z Flip 6', brand: 'Samsung', type: 'smartphone' },
  { pattern: /^SM-[A-Z0-9]+/i, name: (m) => `Samsung Galaxy (${m})`, brand: 'Samsung', type: 'smartphone' },

  // Xiaomi / Redmi / POCO
  { pattern: /2201117P[GY]/i, name: 'Xiaomi Redmi Note 11', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /22101316[A-Z]+/i, name: 'Xiaomi Redmi Note 12 Pro+', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /2302[0-9A-Z]+/i, name: 'Xiaomi Redmi Note 12', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /2312DRA50G/i, name: 'Xiaomi Redmi Note 13 Pro 5G', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /2311DRK48G/i, name: 'POCO X6 Pro 5G', brand: 'POCO', type: 'smartphone' },
  { pattern: /23124RA7E[A-Z]/i, name: 'Xiaomi Redmi Note 13', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /23117PN60G/i, name: 'Xiaomi 14 5G', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /2306EPN60G/i, name: 'Xiaomi 13T 5G', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /23078PND5G/i, name: 'Xiaomi 13T Pro 5G', brand: 'Xiaomi', type: 'smartphone' },
  { pattern: /2201116PG/i, name: 'POCO X4 Pro 5G', brand: 'POCO', type: 'smartphone' },
  { pattern: /23049PCD8G/i, name: 'POCO F5 5G', brand: 'POCO', type: 'smartphone' },
  { pattern: /24053PY09G/i, name: 'POCO F6 5G', brand: 'POCO', type: 'smartphone' },
  { pattern: /M2102J20SG/i, name: 'POCO X3 Pro', brand: 'POCO', type: 'smartphone' },
  { pattern: /M2007J20CG/i, name: 'POCO X3 NFC', brand: 'POCO', type: 'smartphone' },
  { pattern: /^Redmi/i, name: (m) => `Xiaomi ${m}`, brand: 'Xiaomi / Redmi', type: 'smartphone' },
  { pattern: /^POCO/i, name: (m) => m, brand: 'POCO', type: 'smartphone' },

  // Realme
  { pattern: /RMX3363/i, name: 'Realme GT Master Edition', brand: 'Realme', type: 'smartphone' },
  { pattern: /RMX370[09]/i, name: 'Realme 11 Pro+ 5G', brand: 'Realme', type: 'smartphone' },
  { pattern: /RMX3741/i, name: 'Realme 11 5G', brand: 'Realme', type: 'smartphone' },
  { pattern: /RMX3840/i, name: 'Realme 12 Pro+ 5G', brand: 'Realme', type: 'smartphone' },
  { pattern: /RMX3890/i, name: 'Realme C67', brand: 'Realme', type: 'smartphone' },
  { pattern: /RMX3760/i, name: 'Realme C53', brand: 'Realme', type: 'smartphone' },
  { pattern: /RMX3710/i, name: 'Realme C55', brand: 'Realme', type: 'smartphone' },
  { pattern: /^RMX[0-9]+/i, name: (m) => `Realme Smartphone (${m})`, brand: 'Realme', type: 'smartphone' },

  // OPPO
  { pattern: /CPH2525/i, name: 'OPPO Reno 10 5G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2523/i, name: 'OPPO Reno 10 Pro+ 5G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2579/i, name: 'OPPO Reno 11 5G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2599/i, name: 'OPPO Reno 11 Pro 5G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2607/i, name: 'OPPO Reno 12 5G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2629/i, name: 'OPPO Reno 12 Pro 5G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2477/i, name: 'OPPO A78 4G', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2537/i, name: 'OPPO A58', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2577/i, name: 'OPPO A38', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2387/i, name: 'OPPO A57', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2179/i, name: 'OPPO A15', brand: 'OPPO', type: 'smartphone' },
  { pattern: /CPH2239/i, name: 'OPPO A54', brand: 'OPPO', type: 'smartphone' },
  { pattern: /^CPH[0-9]+/i, name: (m) => `OPPO Smartphone (${m})`, brand: 'OPPO', type: 'smartphone' },

  // Infinix
  { pattern: /X6831/i, name: 'Infinix Note 30', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X6833/i, name: 'Infinix Note 30 Pro', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X6836/i, name: 'Infinix GT 10 Pro 5G', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X6850/i, name: 'Infinix Note 40 Pro 5G', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X6851/i, name: 'Infinix Note 40', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X6871/i, name: 'Infinix GT 20 Pro 5G', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X6525/i, name: 'Infinix Smart 8', brand: 'Infinix', type: 'smartphone' },
  { pattern: /X669/i, name: 'Infinix Hot 30i', brand: 'Infinix', type: 'smartphone' },
  { pattern: /^Infinix/i, name: (m) => m, brand: 'Infinix', type: 'smartphone' },

  // Tecno
  { pattern: /KJ6/i, name: 'Tecno Spark 20 Pro', brand: 'Tecno', type: 'smartphone' },
  { pattern: /LH7n/i, name: 'Tecno Pova 6 Pro 5G', brand: 'Tecno', type: 'smartphone' },
  { pattern: /CK8n/i, name: 'Tecno Camon 20 Pro', brand: 'Tecno', type: 'smartphone' },
  { pattern: /^TECNO/i, name: (m) => m, brand: 'Tecno', type: 'smartphone' },

  // Google Pixel
  { pattern: /Pixel\s*8\s*Pro/i, name: 'Google Pixel 8 Pro', brand: 'Google Pixel', type: 'smartphone' },
  { pattern: /Pixel\s*8/i, name: 'Google Pixel 8', brand: 'Google Pixel', type: 'smartphone' },
  { pattern: /Pixel\s*7\s*Pro/i, name: 'Google Pixel 7 Pro', brand: 'Google Pixel', type: 'smartphone' },
  { pattern: /Pixel\s*7/i, name: 'Google Pixel 7', brand: 'Google Pixel', type: 'smartphone' },
  { pattern: /^Pixel/i, name: (m) => m, brand: 'Google Pixel', type: 'smartphone' }
];

function resolveClientDevice(item) {
  // If backend already resolved a high-quality name, sanitize any accidental [GPU: ...] tag
  if (item.device_full_name && item.device_full_name !== 'N/A') {
    let cleanName = item.device_full_name.replace(/\s*\[GPU:.*?\]/i, '').trim();
    if (cleanName.includes('I2218') || item.device_model === 'I2218') {
      cleanName = 'iQOO Z7 Pro 5G';
    }
    const isLap = /Laptop|PC|MacBook|Windows/i.test(cleanName);
    return {
      fullName: cleanName,
      deviceType: isLap ? 'Laptop / PC' : 'Smartphone',
      type: isLap ? 'laptop' : 'smartphone'
    };
  }

  const model = (item.device_model || '').trim();
  const ua = item.user_agent || '';

  // Direct check for I2218
  if (/I2218/i.test(model) || /I2218/i.test(ua)) {
    return { fullName: 'iQOO Z7 Pro 5G', brand: 'iQOO', deviceType: 'Smartphone', type: 'smartphone' };
  }

  if (model && model !== 'N/A' && model !== 'K') {
    for (const entry of CLIENT_KNOWN_MODELS) {
      if (entry.pattern.test(model)) {
        const full = typeof entry.name === 'function' ? entry.name(model) : entry.name;
        return { fullName: full, brand: entry.brand, deviceType: 'Smartphone', type: entry.type || 'smartphone' };
      }
    }
  }

  // Check UA
  for (const entry of CLIENT_KNOWN_MODELS) {
    if (entry.pattern.test(ua)) {
      const match = ua.match(entry.pattern);
      const full = typeof entry.name === 'function' ? entry.name(match ? match[0] : model) : entry.name;
      return { fullName: full, brand: entry.brand, deviceType: 'Smartphone', type: entry.type || 'smartphone' };
    }
  }

  // Apple iPhone
  if (/iPhone/i.test(ua) || model === 'iPhone') {
    let iPhoneModel = 'Apple iPhone';
    if (item.screen_res && item.screen_res !== 'N/A') {
      const [w, h] = item.screen_res.split('x').map(Number);
      const min = Math.min(w, h);
      const max = Math.max(w, h);
      if (min === 393 && max === 852) iPhoneModel = 'Apple iPhone 15 / 15 Pro / 14 Pro';
      else if (min === 430 && max === 932) iPhoneModel = 'Apple iPhone 15 Pro Max / 15 Plus / 14 Pro Max';
      else if (min === 390 && max === 844) iPhoneModel = 'Apple iPhone 14 / 13 / 13 Pro / 12';
      else if (min === 428 && max === 926) iPhoneModel = 'Apple iPhone 14 Plus / 13 Pro Max / 12 Pro Max';
      else if (min === 414 && max === 896) iPhoneModel = 'Apple iPhone 11 / XR / XS Max';
    }
    return { fullName: iPhoneModel, brand: 'Apple', deviceType: 'Smartphone', type: 'smartphone' };
  }

  if (/iPad/i.test(ua)) return { fullName: 'Apple iPad', brand: 'Apple', deviceType: 'Tablet', type: 'tablet' };
  if (/Macintosh|Mac OS X/i.test(ua)) return { fullName: 'Apple Mac (MacBook / iMac)', brand: 'Apple', deviceType: 'MacBook', type: 'laptop' };

  if (/Windows NT/i.test(ua) || item.platform === 'Windows') {
    const isLap = (item.gpu_renderer && /Laptop GPU|Iris|Radeon|UHD/i.test(item.gpu_renderer));
    const label = isLap ? 'Laptop Windows' : 'PC / Laptop Windows';
    return { fullName: label, brand: 'Windows', deviceType: isLap ? 'Laptop' : 'PC', type: isLap ? 'laptop' : 'desktop' };
  }

  if (/Android/i.test(ua)) {
    return {
      fullName: model && model !== 'K' ? `Smartphone Android (${model})` : 'Smartphone Android',
      brand: 'Android',
      deviceType: 'Smartphone',
      type: 'smartphone'
    };
  }

  return { fullName: model || 'Perangkat Standar', brand: 'N/A', deviceType: 'Perangkat', type: 'smartphone' };
}

// ============= OS DETECTION =============
function parseOS(ua) {
  ua = ua || '';
  const winMatch = ua.match(/Windows NT (\d+\.\d+)/);
  if (winMatch) {
    const v = { '10.0': 'Windows 10/11', '6.3': 'Windows 8.1', '6.2': 'Windows 8', '6.1': 'Windows 7' };
    return v[winMatch[1]] || `Windows NT ${winMatch[1]}`;
  }
  const macMatch = ua.match(/Mac OS X (\d+[._]\d+[._]?\d*)/);
  if (macMatch) return `macOS ${macMatch[1].replace(/_/g, '.')}`;
  const iosMatch = ua.match(/iPhone OS (\d+[._]\d+)/);
  if (iosMatch) return `iOS ${iosMatch[1].replace(/_/g, '.')}`;
  const ipadMatch = ua.match(/CPU OS (\d+[._]\d+)/);
  if (ipadMatch) return `iPadOS ${ipadMatch[1].replace(/_/g, '.')}`;
  const androidMatch = ua.match(/Android (\d+\.?\d*)/);
  if (androidMatch) return `Android ${androidMatch[1]}`;
  if (ua.includes('Linux')) return 'Linux';
  if (ua.includes('CrOS')) return 'Chrome OS';
  return 'Sistem Tidak Diketahui';
}

// ============= BROWSER DETECTION =============
function parseBrowser(ua) {
  ua = ua || '';
  const edgeMatch = ua.match(/Edg(?:e|A|iOS)?\/(\d+)/);
  if (edgeMatch) return `Edge ${edgeMatch[1]}`;
  if (ua.match(/OPR|Opera/)) { const m = ua.match(/(?:OPR|Opera)\/(\d+)/); return m ? `Opera ${m[1]}` : 'Opera'; }
  const samsung = ua.match(/SamsungBrowser\/(\d+)/);
  if (samsung) return `Samsung Internet ${samsung[1]}`;
  const firefox = ua.match(/Firefox\/(\d+)/);
  if (firefox) return `Firefox ${firefox[1]}`;
  const chrome = ua.match(/Chrome\/(\d+)/);
  if (chrome) return `Chrome ${chrome[1]}`;
  const safari = ua.match(/Version\/(\d+).*Safari/);
  if (safari) return `Safari ${safari[1]}`;
  return 'Browser Web';
}

// ============= PDF EXPORT PER VISITOR ENTRY =============
function exportVisitorPdf(idx, code) {
  // Grab the card element
  const card = document.querySelector(`.visitor-card[data-idx="${idx}"]`);
  if (!card) return;

  const printWin = window.open('', '_blank', 'width=900,height=700');
  if (!printWin) {
    showToast('Popup diblokir browser, izinkan popup terlebih dahulu.', 'error');
    return;
  }

  // Clone map iframes properly (they don't copy via innerHTML)
  const mapContainer = card.querySelector('.visitor-map-wrap');
  let mapHtml = '';
  if (mapContainer) {
    const iframe = mapContainer.querySelector('iframe');
    if (iframe) {
      mapHtml = `<iframe src="${iframe.src}" style="width:100%;height:280px;border:none;border-radius:10px;" loading="eager"></iframe>`;
    }
  }

  // Build HTML minus the iframe (innerHTML doesn't carry it), then inject
  let cardHtml = card.outerHTML;
  // Remove existing action buttons area from print
  cardHtml = cardHtml.replace(/<div[^>]*class="visitor-pdf-actions"[^>]*>.*?<\/div>/s, '');
  // Remove the placeholder map div and replace with real iframe in print
  if (mapHtml) {
    cardHtml = cardHtml.replace(/<div[^>]*class="visitor-map-wrap"[^>]*>.*?<\/div>/s, `<div class="visitor-map-wrap">${mapHtml}</div>`);
  }

  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Data Pengunjung #${idx + 1} - /${code}</title>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #090d16;
          color: #f1f5f9;
          padding: 32px;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .print-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(239,68,68,0.3);
        }
        .print-logo {
          font-size: 22px;
          font-weight: 800;
          color: #ef4444;
        }
        .print-meta {
          font-size: 13px;
          color: #94a3b8;
        }
        .visitor-card {
          background: rgba(18,24,38,0.95);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 16px;
          padding: 20px;
        }
        .visitor-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 12px; }
        .visitor-id-group { display: flex; gap: 12px; align-items: flex-start; }
        .session-index { font-size: 22px; font-weight: 900; color: rgba(239,68,68,0.5); min-width: 40px; line-height: 1; }
        .visitor-time { font-size: 13px; font-weight: 600; color: #fff; margin-bottom: 4px; }
        .visitor-referrer { font-size: 12px; color: #64748b; display: flex; gap: 5px; align-items: center; }
        .visitor-ip-group { text-align: right; }
        .ip-tag { display: inline-flex; align-items: center; gap: 6px; background: rgba(239,68,68,0.12); color: #fca5a5; border: 1px solid rgba(239,68,68,0.25); border-radius: 20px; padding: 3px 12px; font-size: 12px; font-weight: 600; font-family: monospace; margin-bottom: 4px; }
        .ip-loc-sub { font-size: 11px; color: #64748b; display: flex; align-items: center; gap: 4px; justify-content: flex-end; }
        .device-spotlight { display: flex; align-items: center; gap: 16px; padding: 14px; background: rgba(255,255,255,0.03); border-radius: 12px; margin-bottom: 16px; border: 1px solid rgba(255,255,255,0.06); }
        .device-avatar { width: 48px; height: 48px; border-radius: 12px; background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.2); display: flex; align-items: center; justify-content: center; color: #ef4444; flex-shrink: 0; }
        .device-name-main { font-size: 17px; font-weight: 800; color: #fff; }
        .device-badges-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
        .hud-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
        .hud-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 12px; }
        .hud-label { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; margin-bottom: 6px; }
        .hud-value { font-size: 14px; font-weight: 700; color: #fff; margin-bottom: 2px; }
        .hud-sub { font-size: 12px; color: #64748b; }
        .telemetry-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 10px; border: 1px solid rgba(255,255,255,0.06); }
        .battery-gauge { display: flex; align-items: center; gap: 8px; }
        .battery-track { width: 80px; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; }
        .battery-fill { height: 100%; border-radius: 4px; }
        .battery-pct { font-size: 13px; font-weight: 700; }
        .battery-status-tag { font-size: 11px; color: #64748b; }
        .telemetry-chips { display: flex; gap: 8px; flex-wrap: wrap; }
        .telemetry-chip { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #94a3b8; background: rgba(255,255,255,0.05); border-radius: 6px; padding: 4px 8px; }
        .device-badge-crimson { background: rgba(239,68,68,0.15); color: #fca5a5; border: 1px solid rgba(239,68,68,0.25); padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
        .device-name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .visitor-map-wrap { margin-top: 16px; border-radius: 10px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); background: #07090e; }
        .visitor-pdf-actions { display: none; }
        @keyframes radarPing {
          0% { transform: scale(0.6); opacity: 1; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @media print {
          body { background: #090d16 !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
      </style>
    </head>
    <body>
      <div class="print-header">
        <div class="print-logo">KilasLink</div>
        <div class="print-meta">Laporan Intelijen Pengunjung &bull; Shortlink: /${code} &bull; Sesi #${idx + 1} &bull; Dicetak: ${new Date().toLocaleString('id-ID')}</div>
      </div>
      ${cardHtml}
      <script>
        // Auto trigger print when loaded
        window.onload = function() {
          setTimeout(function() { window.print(); }, 800);
        };
      </script>
    </body>
    </html>
  `);
  printWin.document.close();
}

// ============= BUILD CYBER VISITOR CARD (HUD LAYOUT) =============
function buildVisitorCard(item, idx) {
  const devInfo = resolveClientDevice(item);
  const os = parseOS(item.user_agent);
  const browser = parseBrowser(item.user_agent);
  const cleanGpu = cleanGpuRenderer(item.gpu_renderer);

  // Pick device SVG icon based on type
  let deviceSvg = SVG_ICONS.smartphone;
  if (devInfo.type === 'laptop') deviceSvg = SVG_ICONS.laptop;
  else if (devInfo.type === 'desktop') deviceSvg = SVG_ICONS.desktop;
  else if (devInfo.type === 'tablet') deviceSvg = SVG_ICONS.tablet;

  // Battery bar logic with SVG
  let batteryHtml = `<div class="battery-gauge"><span style="color:var(--text-muted);font-size:12px;">Baterai: N/A</span></div>`;
  if (item.battery_level && item.battery_level !== 'N/A') {
    const pct = parseInt(item.battery_level) || 0;
    const isCharging = (item.battery_charging || '').toLowerCase().includes('charge');
    const barColor = pct > 50 ? '#10b981' : pct > 20 ? '#f59e0b' : '#ef4444';
    const battIcon = isCharging ? SVG_ICONS.batteryBolt : SVG_ICONS.battery;
    const statusLabel = isCharging ? 'Sedang Mengisi' : 'Aktif (Baterai)';

    batteryHtml = `
      <div class="battery-gauge">
        <span style="color:${barColor};display:flex;align-items:center;">${battIcon}</span>
        <div class="battery-track">
          <div class="battery-fill" style="width:${pct}%;background:${barColor};"></div>
        </div>
        <span class="battery-pct" style="color:${barColor};">${item.battery_level}</span>
        <span class="battery-status-tag">${statusLabel}</span>
      </div>`;
  }

  // Raw model code badge if different from full name
  const rawModelBadge = (item.device_model && item.device_model !== 'N/A' && !devInfo.fullName.includes(item.device_model))
    ? `<span class="device-badge-crimson">Model: ${item.device_model}</span>`
    : '';

  // Location string logic
  let cityMain = 'Lokasi Terdeteksi';
  let locationDetail = 'Wilayah Tidak Diketahui';
  if (item.city && item.city !== 'N/A') {
    cityMain = item.city;
    const parts = [];
    if (item.region && item.region !== 'N/A' && item.region !== item.city) parts.push(item.region);
    if (item.country && item.country !== 'N/A') parts.push(item.country);
    locationDetail = parts.length > 0 ? parts.join(', ') : 'Indonesia';
  } else if (item.ip_address && (item.ip_address.includes('127.0.0.1') || item.ip_address.startsWith('192.168.'))) {
    cityMain = 'Jaringan Lokal';
    locationDetail = 'Private Subnet (LAN/WiFi)';
  } else if (item.country && item.country !== 'N/A') {
    cityMain = item.country;
    locationDetail = 'IP Internasional';
  }

  const ispMain = (item.isp && item.isp !== 'N/A') ? item.isp : 'Penyedia Jaringan';
  const connectionType = (item.connection_type && item.connection_type !== 'N/A') ? item.connection_type : 'Broadband / Seluler';

  const sessionNum = String(idx + 1).padStart(2, '0');

  // Strategic Map (ip-api.com cache map)
  let mapHtml = '';
  if (item.lat && item.lon && item.lat !== null && item.lon !== null) {
    const lat = parseFloat(item.lat);
    const lon = parseFloat(item.lon);
    if (!isNaN(lat) && !isNaN(lon)) {
      const zoom = (item.city && item.city !== 'N/A') ? 10 : 6;
      const mapSrc = `https://cache.ip-api.com/${lon},${lat},${zoom}`;
      const gmapsUrl = `https://www.google.com/maps?q=${lat},${lon}`;
      const ipApiUrl = item.ip_address ? `https://ip-api.com/#${encodeURIComponent(item.ip_address)}` : `https://ip-api.com/#${lat},${lon}`;

      mapHtml = `
        <div class="visitor-map-wrap" style="margin-top:16px;border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);background:#07090e;position:relative;">
          <!-- Tactical HUD Header -->
          <div style="position:absolute;top:0;left:0;right:0;padding:8px 12px;background:linear-gradient(to bottom,rgba(7,9,14,0.92),rgba(7,9,14,0.4),transparent);z-index:10;display:flex;align-items:center;justify-content:space-between;pointer-events:none;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="color:#ef4444;display:flex;">${SVG_ICONS.mapPin}</span>
              <span style="font-size:11px;font-weight:700;color:#fca5a5;text-transform:uppercase;letter-spacing:0.5px;">Peta Strategis IP-API</span>
            </div>
            <span style="font-size:10px;font-family:monospace;color:#94a3b8;background:rgba(255,255,255,0.06);padding:2px 6px;border-radius:4px;border:1px solid rgba(255,255,255,0.08);">
              ${lat.toFixed(4)}, ${lon.toFixed(4)}
            </span>
          </div>

          <!-- Map Image Container -->
          <div style="position:relative;width:100%;height:220px;overflow:hidden;background:#090d16;">
            <img
              src="${mapSrc}"
              alt="Peta Strategis IP-API ${cityMain}"
              loading="lazy"
              style="width:100%;height:100%;object-fit:cover;display:block;filter:invert(0.9) hue-rotate(180deg) brightness(0.85) contrast(1.15);"
              onerror="this.style.display='none';this.parentElement.querySelector('.tactical-reticle').style.display='none';this.parentElement.querySelector('.map-fallback').style.display='flex';"
            />

            <!-- Tactical Radar Reticle / Target Pin in Center -->
            <div class="tactical-reticle" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:5;">
              <div style="position:relative;width:34px;height:34px;display:flex;align-items:center;justify-content:center;">
                <div style="position:absolute;width:34px;height:34px;border-radius:50%;border:1px solid rgba(239,68,68,0.5);animation:radarPing 2s infinite ease-out;"></div>
                <div style="position:absolute;width:18px;height:18px;border-radius:50%;background:rgba(239,68,68,0.22);border:1px solid #ef4444;"></div>
                <div style="width:6px;height:6px;border-radius:50%;background:#ef4444;box-shadow:0 0 8px #ef4444;"></div>
                <div style="position:absolute;top:-4px;width:1px;height:6px;background:rgba(239,68,68,0.8);"></div>
                <div style="position:absolute;bottom:-4px;width:1px;height:6px;background:rgba(239,68,68,0.8);"></div>
                <div style="position:absolute;left:-4px;height:1px;width:6px;background:rgba(239,68,68,0.8);"></div>
                <div style="position:absolute;right:-4px;height:1px;width:6px;background:rgba(239,68,68,0.8);"></div>
              </div>
              <div style="margin-top:6px;padding:2px 8px;border-radius:4px;background:rgba(7,9,14,0.9);backdrop-filter:blur(6px);border:1px solid rgba(239,68,68,0.4);color:#fca5a5;font-size:10px;font-weight:700;white-space:nowrap;letter-spacing:0.3px;box-shadow:0 2px 8px rgba(0,0,0,0.5);">
                ${cityMain}
              </div>
            </div>

            <!-- Fallback if map image fails -->
            <div class="map-fallback" style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;color:#64748b;font-size:12px;background:#090d16;">
              Citra peta IP-API tidak dapat dimuat
            </div>
          </div>

          <!-- Tactical Footer -->
          <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 12px;background:rgba(7,9,14,0.9);border-top:1px solid rgba(255,255,255,0.06);font-size:10px;">
            <span style="color:#64748b;display:flex;align-items:center;gap:4px;">
              <span style="width:6px;height:6px;border-radius:50%;background:#10b981;display:inline-block;"></span>
              Resolusi: ${zoom === 10 ? 'Wilayah Kota (10x)' : 'Regional (6x)'}
            </span>
            <div style="display:flex;gap:12px;">
              <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" style="color:#60a5fa;text-decoration:none;font-weight:600;">
                Google Maps &rarr;
              </a>
              <a href="${ipApiUrl}" target="_blank" rel="noopener noreferrer" style="color:#c084fc;text-decoration:none;font-weight:600;">
                IP-API &rarr;
              </a>
            </div>
          </div>
        </div>
      `;
    }
  }

  return `
    <div class="visitor-card" data-idx="${idx}">
      <!-- 1. Header Row: Session Index + Date/Referrer + IP Tag & Quick Location -->
      <div class="visitor-header">
        <div class="visitor-id-group">
          <div class="session-index">#${sessionNum}</div>
          <div>
            <div class="visitor-time">${formatDate(item.clicked_at)}</div>
            <div class="visitor-referrer">
              ${SVG_ICONS.compass}
              <span>Rujukan: <strong>${item.referrer || 'Direct'}</strong></span>
            </div>
          </div>
        </div>
        <div class="visitor-ip-group">
          <div class="ip-tag">
            ${SVG_ICONS.globe}
            <span>${item.ip_address}</span>
          </div>
          <div class="ip-loc-sub">
            ${SVG_ICONS.mapPin}
            <span>${cityMain}</span>
          </div>
        </div>
      </div>

      <!-- 2. Device Spotlight Banner (Spotlight Hardware) -->
      <div class="device-spotlight">
        <div class="device-avatar">
          ${deviceSvg}
        </div>
        <div class="device-identity">
          <div class="device-name-row">
            <span class="device-name-main">${devInfo.fullName}</span>
            ${rawModelBadge}
          </div>
          <div class="device-badges-row">
            <span style="background:rgba(255,255,255,0.06);padding:2px 8px;border-radius:6px;font-size:11px;font-weight:600;">
              Kategori: ${devInfo.deviceType}
            </span>
            <span style="background:rgba(239,68,68,0.12);color:#fca5a5;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:600;">
              ${os}
            </span>
            <span style="background:rgba(255,255,255,0.06);padding:2px 8px;border-radius:6px;font-size:11px;font-weight:600;">
              ${browser}
            </span>
          </div>
        </div>
      </div>

      <!-- 3. The 4-Grid HUD Matrix (Tata Letak Sangat Rapi & Jelas) -->
      <div class="hud-grid">
        <!-- Box 1: Lokasi -->
        <div class="hud-card">
          <div class="hud-label">
            ${SVG_ICONS.mapPin}
            <span>Lokasi Geografis</span>
          </div>
          <div class="hud-value">${cityMain}</div>
          <div class="hud-sub">${locationDetail}</div>
        </div>

        <!-- Box 2: Provider ISP -->
        <div class="hud-card">
          <div class="hud-label">
            ${SVG_ICONS.tower}
            <span>Penyedia Internet (ISP)</span>
          </div>
          <div class="hud-value">${ispMain}</div>
          <div class="hud-sub">Tipe Sinyal: ${connectionType}</div>
        </div>

        <!-- Box 3: Sistem & Browser -->
        <div class="hud-card">
          <div class="hud-label">
            ${SVG_ICONS.browser}
            <span>Sistem Operasi & Browser</span>
          </div>
          <div class="hud-value">${os}</div>
          <div class="hud-sub">Peramban: ${browser}</div>
        </div>

        <!-- Box 4: Chipset & GPU Renderer -->
        <div class="hud-card">
          <div class="hud-label">
            ${SVG_ICONS.cpu}
            <span>Chipset / GPU Renderer</span>
          </div>
          <div class="hud-value">${cleanGpu}</div>
          <div class="hud-sub">Akselerasi Grafis Hardware</div>
        </div>
      </div>

      <!-- 4. Telemetry Footer: Baterai, Resolusi Layar, Zona Waktu, Bahasa -->
      <div class="telemetry-bar">
        ${batteryHtml}

        <div class="telemetry-chips">
          <div class="telemetry-chip" title="Resolusi Layar">
            ${SVG_ICONS.display}
            <span>${item.screen_res && item.screen_res !== 'N/A' ? item.screen_res : 'Layar Standar'}</span>
          </div>
          <div class="telemetry-chip" title="Zona Waktu">
            ${SVG_ICONS.clock}
            <span>${item.timezone && item.timezone !== 'N/A' ? item.timezone : 'Asia/Jakarta'}</span>
          </div>
          <div class="telemetry-chip" title="Bahasa Sistem">
            ${SVG_ICONS.globe}
            <span>${item.language && item.language !== 'N/A' ? item.language : 'id-ID'}</span>
          </div>
        </div>
      </div>

      <!-- 5. Map Embed -->
      ${mapHtml}

      <!-- 6. PDF Export per entry -->
      <div class="visitor-pdf-actions" style="display:flex;justify-content:flex-end;margin-top:14px;">
        <button
          onclick="exportVisitorPdf(${idx}, currentModalCode)"
          class="btn-table"
          style="padding:7px 14px;color:#fca5a5;border-color:rgba(239,68,68,0.35);gap:6px;"
          title="Export data sesi ini ke PDF"
        >
          ${SVG_ICONS.download}
          <span>Export PDF</span>
        </button>
      </div>
    </div>
  `;
}

// ============= HISTORY MODAL =============
let currentModalCode = '';
async function openHistoryModal(code) {
  currentModalCode = code;
  const modal = document.getElementById('historyModal');
  const modalBody = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');
  if (!modal || !modalBody) return;

  modalTitle.innerHTML = `
    <span style="display:inline-flex;align-items:center;color:#ef4444;margin-right:8px;">${SVG_ICONS.shield}</span>
    <span>Hasil Pelacakan Intelijen:</span>
    <span class="code-badge" style="margin-left:8px;">/${code}</span>
  `;

  modalBody.innerHTML = `
    <div style="text-align:center;padding:48px;color:var(--text-secondary);">
      <div style="margin-bottom:12px;color:#ef4444;display:flex;justify-content:center;">${SVG_ICONS.spinner}</div>
      <p style="font-weight:600;">Memuat data pelacakan cyber...</p>
    </div>`;

  modal.classList.add('active');

  try {
    const res = await fetch(`/api/links/${encodeURIComponent(code)}`);
    const result = await res.json();
    if (!result.success) {
      modalBody.innerHTML = `<p style="color:var(--primary-red);font-weight:700;">${result.error}</p>`;
      return;
    }

    const { original_url, clicks, created_at, last_clicked_at, history } = result.data;

    const visitorCards = (history && history.length > 0)
      ? history.map((item, idx) => buildVisitorCard(item, idx)).join('')
      : `
        <div style="text-align:center;padding:48px;color:var(--text-muted);background:rgba(255,255,255,0.02);border:1px dashed rgba(239,68,68,0.25);border-radius:14px;">
          <div style="color:var(--text-muted);display:flex;justify-content:center;margin-bottom:12px;">${SVG_ICONS.inbox}</div>
          <p style="font-size:15px;font-weight:600;color:var(--text-secondary);">Belum ada kunjungan terdeteksi</p>
          <p style="font-size:13px;margin-top:4px;">Bagikan shortlink untuk mulai mengumpulkan data intelijen pengunjung secara real-time.</p>
        </div>`;

    modalBody.innerHTML = `
      <!-- Top Overview Stats (Crimson Cyber Cards) -->
      <div class="modal-summary-grid">
        <div class="summary-box">
          <div class="summary-num">${clicks}</div>
          <div class="summary-title">Total Kunjungan</div>
        </div>
        <div class="summary-box">
          <div class="summary-num" style="font-size:16px;color:var(--text-primary);padding-top:6px;">${formatDate(created_at)}</div>
          <div class="summary-title">Dibuat Pada</div>
        </div>
        <div class="summary-box">
          <div class="summary-num" style="font-size:16px;color:var(--text-primary);padding-top:6px;">${formatDate(last_clicked_at)}</div>
          <div class="summary-title">Aktivitas Terakhir</div>
        </div>
      </div>

      <!-- Target URL Bar -->
      <div class="target-url-box">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="color:#ef4444;display:flex;align-items:center;">${SVG_ICONS.link}</span>
          <span style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;">URL Tujuan:</span>
        </div>
        <a href="${original_url}" target="_blank" rel="noopener noreferrer" class="target-url-link">
          <span>${original_url}</span>
          ${SVG_ICONS.external}
        </a>
      </div>

      <!-- Visitor Log Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;padding-top:8px;">
        <h4 style="font-size:16px;font-weight:800;display:flex;align-items:center;gap:8px;color:#ffffff;">
          <span style="color:#ef4444;display:flex;align-items:center;">${SVG_ICONS.chart}</span>
          <span>Log Intelijen Perangkat</span>
        </h4>
        <span style="background:rgba(239,68,68,0.15);color:#fca5a5;border:1px solid rgba(239,68,68,0.3);font-size:11px;padding:3px 10px;border-radius:20px;font-weight:700;">
          ${history ? history.length : 0} Sesi Terdeteksi
        </span>
      </div>

      <!-- Visitor Cards List -->
      <div style="max-height:500px;overflow-y:auto;padding-right:4px;">
        ${visitorCards}
      </div>
    `;
  } catch (err) {
    modalBody.innerHTML = `<p style="color:var(--primary-red);font-weight:700;">Koneksi gagal atau terputus.</p>`;
  }
}

function closeHistoryModal() {
  const m = document.getElementById('historyModal');
  if (m) m.classList.remove('active');
}

// ============= DELETE LINK =============
async function handleDelete(code, callback) {
  if (!confirm(`Hapus shortlink /${code} dan semua riwayat pelacakannya?`)) return;
  try {
    const res = await fetch(`/api/links/${encodeURIComponent(code)}`, { method: 'DELETE' });
    const result = await res.json();
    if (result.success) {
      showToast('Shortlink berhasil dihapus.', 'success');
      if (callback) callback();
    } else {
      showToast(result.error || 'Gagal menghapus.', 'error');
    }
  } catch {
    showToast('Koneksi gagal.', 'error');
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeHistoryModal();
});
