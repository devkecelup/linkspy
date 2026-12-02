/**
 * Comprehensive Device & Hardware Model Detector
 * Maps model numbers, user-agents, GPU renderers, and screen hints into human-friendly full device names.
 */

const KNOWN_MODELS = [
  // ===== iQOO =====
  { pattern: /I2218/i, name: 'iQOO Z7 Pro 5G', brand: 'iQOO' },
  { pattern: /I2208/i, name: 'iQOO Z7 Pro 5G', brand: 'iQOO' },
  { pattern: /I2207/i, name: 'iQOO Z7 5G', brand: 'iQOO' },
  { pattern: /I2213/i, name: 'iQOO Z7x 5G', brand: 'iQOO' },
  { pattern: /I2214/i, name: 'iQOO Neo 7 Pro 5G', brand: 'iQOO' },
  { pattern: /I2220/i, name: 'iQOO 12 5G', brand: 'iQOO' },
  { pattern: /I2302/i, name: 'iQOO Z9 5G', brand: 'iQOO' },
  { pattern: /I2217/i, name: 'iQOO Z9x 5G', brand: 'iQOO' },
  { pattern: /^I22[0-9]{2}/i, name: (m) => `iQOO Z7 / Neo Series (${m})`, brand: 'iQOO' },
  { pattern: /^I2[0-9]{3}/i, name: (m) => `iQOO Smartphone (${m})`, brand: 'iQOO' },
  { pattern: /I2011/i, name: 'iQOO 7', brand: 'iQOO' },
  { pattern: /I2012/i, name: 'iQOO 7 Legend', brand: 'iQOO' },
  { pattern: /I2126/i, name: 'iQOO 9 Pro', brand: 'iQOO' },
  { pattern: /I2127/i, name: 'iQOO 9T', brand: 'iQOO' },
  { pattern: /I2021/i, name: 'iQOO 9', brand: 'iQOO' },
  { pattern: /I2022/i, name: 'iQOO 9 SE', brand: 'iQOO' },
  { pattern: /V2254[A-Z]?/i, name: 'iQOO 11 5G', brand: 'iQOO' },
  { pattern: /V2307[A-Z]?/i, name: 'iQOO 12 5G', brand: 'iQOO' },
  { pattern: /V2405[A-Z]?/i, name: 'iQOO 13 5G', brand: 'iQOO' },
  { pattern: /V2324[A-Z]?/i, name: 'iQOO Neo 9 5G', brand: 'iQOO' },
  { pattern: /V2230EA/i, name: 'iQOO Neo 7 SE', brand: 'iQOO' },
  { pattern: /V2231[A-Z]?/i, name: 'iQOO Neo 7', brand: 'iQOO' },
  { pattern: /V2232[A-Z]?/i, name: 'iQOO Neo 7 Racing', brand: 'iQOO' },
  { pattern: /V2136[A-Z]?/i, name: 'iQOO Neo 6', brand: 'iQOO' },
  { pattern: /V2144[A-Z]?/i, name: 'iQOO 9', brand: 'iQOO' },
  { pattern: /V2141[A-Z]?/i, name: 'iQOO 8 Pro', brand: 'iQOO' },
  { pattern: /V2188[A-Z]?/i, name: 'iQOO 10', brand: 'iQOO' },
  { pattern: /V2361[A-Z]?/i, name: 'iQOO Z9 5G', brand: 'iQOO' },
  { pattern: /V2352[A-Z]?/i, name: 'iQOO Z9 Turbo', brand: 'iQOO' },
  { pattern: /V2354[A-Z]?/i, name: 'iQOO Z9x', brand: 'iQOO' },
  { pattern: /V2073[A-Z]?/i, name: 'iQOO 7', brand: 'iQOO' },
  { pattern: /V2055[A-Z]?/i, name: 'iQOO Neo 5', brand: 'iQOO' },
  { pattern: /V2024[A-Z]?/i, name: 'iQOO 5 Pro', brand: 'iQOO' },
  { pattern: /V2020[A-Z]?/i, name: 'iQOO Z1', brand: 'iQOO' },
  { pattern: /V2012[A-Z]?/i, name: 'iQOO Z1x', brand: 'iQOO' },
  { pattern: /^iQOO/i, name: (m) => m, brand: 'iQOO' },

  // ===== Vivo =====
  { pattern: /(?:vivo\s+)?1904/i, name: 'Vivo Y12', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1906/i, name: 'Vivo Y11', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1901/i, name: 'Vivo Y15', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1902/i, name: 'Vivo Y17', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1907/i, name: 'Vivo S1', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1919/i, name: 'Vivo V17', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1920/i, name: 'Vivo V17 Pro', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?1935/i, name: 'Vivo Y30', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?2007/i, name: 'Vivo V20', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?2018/i, name: 'Vivo V20 SE', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?2023/i, name: 'Vivo Y20', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?2026/i, name: 'Vivo Y12s', brand: 'Vivo' },
  { pattern: /(?:vivo\s+)?2038/i, name: 'Vivo Y20s', brand: 'Vivo' },
  { pattern: /V2109/i, name: 'Vivo Y21', brand: 'Vivo' },
  { pattern: /V2111/i, name: 'Vivo Y21s', brand: 'Vivo' },
  { pattern: /V2120/i, name: 'Vivo Y15s', brand: 'Vivo' },
  { pattern: /V2134/i, name: 'Vivo V23e', brand: 'Vivo' },
  { pattern: /V2140/i, name: 'Vivo Y21T', brand: 'Vivo' },
  { pattern: /V2158/i, name: 'Vivo Y01', brand: 'Vivo' },
  { pattern: /V2166/i, name: 'Vivo Y35', brand: 'Vivo' },
  { pattern: /V2202/i, name: 'Vivo Y22', brand: 'Vivo' },
  { pattern: /V2205/i, name: 'Vivo V25 5G', brand: 'Vivo' },
  { pattern: /V2225/i, name: 'Vivo V27e', brand: 'Vivo' },
  { pattern: /V2230/i, name: 'Vivo V27 5G', brand: 'Vivo' },
  { pattern: /V2246/i, name: 'Vivo Y36 4G/5G', brand: 'Vivo' },
  { pattern: /V2250/i, name: 'Vivo V27 Pro 5G', brand: 'Vivo' },
  { pattern: /V2310/i, name: 'Vivo V29 5G', brand: 'Vivo' },
  { pattern: /V2312/i, name: 'Vivo V29e 5G', brand: 'Vivo' },
  { pattern: /V2318/i, name: 'Vivo V30 5G', brand: 'Vivo' },
  { pattern: /V2320/i, name: 'Vivo V30 Pro 5G', brand: 'Vivo' },
  { pattern: /V2327/i, name: 'Vivo Y27 4G/5G', brand: 'Vivo' },
  { pattern: /V2343/i, name: 'Vivo Y17s', brand: 'Vivo' },
  { pattern: /V2348/i, name: 'Vivo Y28 4G/5G', brand: 'Vivo' },
  { pattern: /V2359/i, name: 'Vivo V40 5G', brand: 'Vivo' },
  { pattern: /V2413/i, name: 'Vivo V40 Lite', brand: 'Vivo' },
  { pattern: /^vivo/i, name: (m) => m, brand: 'Vivo' },

  // ===== Samsung Galaxy =====
  { pattern: /SM-A546[A-Z]?/i, name: 'Samsung Galaxy A54 5G', brand: 'Samsung' },
  { pattern: /SM-A556[A-Z]?/i, name: 'Samsung Galaxy A55 5G', brand: 'Samsung' },
  { pattern: /SM-A346[A-Z]?/i, name: 'Samsung Galaxy A34 5G', brand: 'Samsung' },
  { pattern: /SM-A356[A-Z]?/i, name: 'Samsung Galaxy A35 5G', brand: 'Samsung' },
  { pattern: /SM-A14[56][A-Z]?/i, name: 'Samsung Galaxy A14', brand: 'Samsung' },
  { pattern: /SM-A15[56][A-Z]?/i, name: 'Samsung Galaxy A15', brand: 'Samsung' },
  { pattern: /SM-A245[A-Z]?/i, name: 'Samsung Galaxy A24', brand: 'Samsung' },
  { pattern: /SM-A256[A-Z]?/i, name: 'Samsung Galaxy A25 5G', brand: 'Samsung' },
  { pattern: /SM-A528[A-Z]?/i, name: 'Samsung Galaxy A52s 5G', brand: 'Samsung' },
  { pattern: /SM-A52[56][A-Z]?/i, name: 'Samsung Galaxy A52', brand: 'Samsung' },
  { pattern: /SM-A736[A-Z]?/i, name: 'Samsung Galaxy A73 5G', brand: 'Samsung' },
  { pattern: /SM-A725[A-Z]?/i, name: 'Samsung Galaxy A72', brand: 'Samsung' },
  { pattern: /SM-S911[A-Z]?/i, name: 'Samsung Galaxy S23', brand: 'Samsung' },
  { pattern: /SM-S916[A-Z]?/i, name: 'Samsung Galaxy S23+', brand: 'Samsung' },
  { pattern: /SM-S918[A-Z]?/i, name: 'Samsung Galaxy S23 Ultra', brand: 'Samsung' },
  { pattern: /SM-S921[A-Z]?/i, name: 'Samsung Galaxy S24', brand: 'Samsung' },
  { pattern: /SM-S926[A-Z]?/i, name: 'Samsung Galaxy S24+', brand: 'Samsung' },
  { pattern: /SM-S928[A-Z]?/i, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung' },
  { pattern: /SM-S901[A-Z]?/i, name: 'Samsung Galaxy S22', brand: 'Samsung' },
  { pattern: /SM-S906[A-Z]?/i, name: 'Samsung Galaxy S22+', brand: 'Samsung' },
  { pattern: /SM-S908[A-Z]?/i, name: 'Samsung Galaxy S22 Ultra', brand: 'Samsung' },
  { pattern: /SM-G99[0168][A-Z]?/i, name: 'Samsung Galaxy S21 / FE', brand: 'Samsung' },
  { pattern: /SM-F946[A-Z]?/i, name: 'Samsung Galaxy Z Fold 5', brand: 'Samsung' },
  { pattern: /SM-F956[A-Z]?/i, name: 'Samsung Galaxy Z Fold 6', brand: 'Samsung' },
  { pattern: /SM-F731[A-Z]?/i, name: 'Samsung Galaxy Z Flip 5', brand: 'Samsung' },
  { pattern: /SM-F741[A-Z]?/i, name: 'Samsung Galaxy Z Flip 6', brand: 'Samsung' },
  { pattern: /^SM-[A-Z0-9]+/i, name: (m) => `Samsung Galaxy (${m})`, brand: 'Samsung' },

  // ===== Xiaomi / Redmi / POCO =====
  { pattern: /2201117P[GY]/i, name: 'Xiaomi Redmi Note 11', brand: 'Xiaomi' },
  { pattern: /22101316[A-Z]+/i, name: 'Xiaomi Redmi Note 12 Pro+', brand: 'Xiaomi' },
  { pattern: /2302[0-9A-Z]+/i, name: 'Xiaomi Redmi Note 12', brand: 'Xiaomi' },
  { pattern: /2312DRA50G/i, name: 'Xiaomi Redmi Note 13 Pro 5G', brand: 'Xiaomi' },
  { pattern: /2311DRK48G/i, name: 'POCO X6 Pro 5G', brand: 'POCO' },
  { pattern: /23124RA7E[A-Z]/i, name: 'Xiaomi Redmi Note 13', brand: 'Xiaomi' },
  { pattern: /23117PN60G/i, name: 'Xiaomi 14 5G', brand: 'Xiaomi' },
  { pattern: /2306EPN60G/i, name: 'Xiaomi 13T 5G', brand: 'Xiaomi' },
  { pattern: /23078PND5G/i, name: 'Xiaomi 13T Pro 5G', brand: 'Xiaomi' },
  { pattern: /2201116PG/i, name: 'POCO X4 Pro 5G', brand: 'POCO' },
  { pattern: /23049PCD8G/i, name: 'POCO F5 5G', brand: 'POCO' },
  { pattern: /24053PY09G/i, name: 'POCO F6 5G', brand: 'POCO' },
  { pattern: /M2102J20SG/i, name: 'POCO X3 Pro', brand: 'POCO' },
  { pattern: /M2007J20CG/i, name: 'POCO X3 NFC', brand: 'POCO' },
  { pattern: /^Redmi/i, name: (m) => `Xiaomi ${m}`, brand: 'Xiaomi / Redmi' },
  { pattern: /^POCO/i, name: (m) => m, brand: 'POCO' },

  // ===== Realme =====
  { pattern: /RMX3363/i, name: 'Realme GT Master Edition', brand: 'Realme' },
  { pattern: /RMX370[09]/i, name: 'Realme 11 Pro+ 5G', brand: 'Realme' },
  { pattern: /RMX3741/i, name: 'Realme 11 5G', brand: 'Realme' },
  { pattern: /RMX3840/i, name: 'Realme 12 Pro+ 5G', brand: 'Realme' },
  { pattern: /RMX3890/i, name: 'Realme C67', brand: 'Realme' },
  { pattern: /RMX3760/i, name: 'Realme C53', brand: 'Realme' },
  { pattern: /RMX3710/i, name: 'Realme C55', brand: 'Realme' },
  { pattern: /^RMX[0-9]+/i, name: (m) => `Realme Smartphone (${m})`, brand: 'Realme' },

  // ===== OPPO =====
  { pattern: /CPH2525/i, name: 'OPPO Reno 10 5G', brand: 'OPPO' },
  { pattern: /CPH2523/i, name: 'OPPO Reno 10 Pro+ 5G', brand: 'OPPO' },
  { pattern: /CPH2579/i, name: 'OPPO Reno 11 5G', brand: 'OPPO' },
  { pattern: /CPH2599/i, name: 'OPPO Reno 11 Pro 5G', brand: 'OPPO' },
  { pattern: /CPH2607/i, name: 'OPPO Reno 12 5G', brand: 'OPPO' },
  { pattern: /CPH2629/i, name: 'OPPO Reno 12 Pro 5G', brand: 'OPPO' },
  { pattern: /CPH2477/i, name: 'OPPO A78 4G', brand: 'OPPO' },
  { pattern: /CPH2537/i, name: 'OPPO A58', brand: 'OPPO' },
  { pattern: /CPH2577/i, name: 'OPPO A38', brand: 'OPPO' },
  { pattern: /CPH2387/i, name: 'OPPO A57', brand: 'OPPO' },
  { pattern: /CPH2179/i, name: 'OPPO A15', brand: 'OPPO' },
  { pattern: /CPH2239/i, name: 'OPPO A54', brand: 'OPPO' },
  { pattern: /^CPH[0-9]+/i, name: (m) => `OPPO Smartphone (${m})`, brand: 'OPPO' },

  // ===== Infinix =====
  { pattern: /X6831/i, name: 'Infinix Note 30', brand: 'Infinix' },
  { pattern: /X6833/i, name: 'Infinix Note 30 Pro', brand: 'Infinix' },
  { pattern: /X6836/i, name: 'Infinix GT 10 Pro 5G', brand: 'Infinix' },
  { pattern: /X6850/i, name: 'Infinix Note 40 Pro 5G', brand: 'Infinix' },
  { pattern: /X6851/i, name: 'Infinix Note 40', brand: 'Infinix' },
  { pattern: /X6871/i, name: 'Infinix GT 20 Pro 5G', brand: 'Infinix' },
  { pattern: /X6525/i, name: 'Infinix Smart 8', brand: 'Infinix' },
  { pattern: /X669/i, name: 'Infinix Hot 30i', brand: 'Infinix' },
  { pattern: /^Infinix/i, name: (m) => m, brand: 'Infinix' },

  // ===== Tecno =====
  { pattern: /KJ6/i, name: 'Tecno Spark 20 Pro', brand: 'Tecno' },
  { pattern: /LH7n/i, name: 'Tecno Pova 6 Pro 5G', brand: 'Tecno' },
  { pattern: /CK8n/i, name: 'Tecno Camon 20 Pro', brand: 'Tecno' },
  { pattern: /^TECNO/i, name: (m) => m, brand: 'Tecno' },

  // ===== Google Pixel =====
  { pattern: /Pixel\s*8\s*Pro/i, name: 'Google Pixel 8 Pro', brand: 'Google Pixel' },
  { pattern: /Pixel\s*8/i, name: 'Google Pixel 8', brand: 'Google Pixel' },
  { pattern: /Pixel\s*7\s*Pro/i, name: 'Google Pixel 7 Pro', brand: 'Google Pixel' },
  { pattern: /Pixel\s*7/i, name: 'Google Pixel 7', brand: 'Google Pixel' },
  { pattern: /^Pixel/i, name: (m) => m, brand: 'Google Pixel' },
];

/**
 * Clean & resolve full device name from model string, UA, GPU, screen, etc.
 */
function resolveDeviceFullName({ model, userAgent = '', platform = '', screenRes = '', gpuRenderer = '' }) {
  const cleanModel = (model || '').trim().replace(/^["']|["']$/g, '');
  const ua = userAgent || '';

  // 1. Check known model patterns from high entropy hints or UA
  const candidate = (cleanModel && cleanModel !== 'N/A' && cleanModel !== 'K') ? cleanModel : '';
  
  if (candidate) {
    for (const item of KNOWN_MODELS) {
      if (item.pattern.test(candidate)) {
        const full = typeof item.name === 'function' ? item.name(candidate) : item.name;
        return {
          fullName: full,
          brand: item.brand,
          deviceType: 'Smartphone',
          icon: 'smartphone'
        };
      }
    }
  }

  // 2. Check if UA itself contains brand or model keywords
  for (const item of KNOWN_MODELS) {
    if (item.pattern.test(ua)) {
      const match = ua.match(item.pattern);
      const full = typeof item.name === 'function' ? item.name(match ? match[0] : candidate) : item.name;
      return {
        fullName: full,
        brand: item.brand,
        deviceType: 'Smartphone',
        icon: 'smartphone'
      };
    }
  }

  // 3. Apple devices (iPhone / iPad / Mac)
  if (/iPhone/i.test(ua) || candidate === 'iPhone') {
    let iPhoneModel = 'Apple iPhone';
    if (screenRes) {
      const [w, h] = screenRes.split('x').map(Number);
      const min = Math.min(w, h);
      const max = Math.max(w, h);
      if (min === 393 && max === 852) iPhoneModel = 'Apple iPhone 15 / 15 Pro / 14 Pro';
      else if (min === 430 && max === 932) iPhoneModel = 'Apple iPhone 15 Pro Max / 15 Plus / 14 Pro Max';
      else if (min === 390 && max === 844) iPhoneModel = 'Apple iPhone 14 / 13 / 13 Pro / 12';
      else if (min === 428 && max === 926) iPhoneModel = 'Apple iPhone 14 Plus / 13 Pro Max / 12 Pro Max';
      else if (min === 414 && max === 896) iPhoneModel = 'Apple iPhone 11 / XR / XS Max';
      else if (min === 375 && max === 812) iPhoneModel = 'Apple iPhone 13 mini / 12 mini / 11 Pro / X';
      else if (min === 375 && max === 667) iPhoneModel = 'Apple iPhone SE / 8 / 7';
    }
    return {
      fullName: iPhoneModel,
      brand: 'Apple',
      deviceType: 'Smartphone',
      icon: 'smartphone'
    };
  }

  if (/iPad/i.test(ua) || candidate === 'iPad') {
    return {
      fullName: 'Apple iPad',
      brand: 'Apple',
      deviceType: 'Tablet',
      icon: 'tablet'
    };
  }

  if (/Macintosh|Mac OS X/i.test(ua)) {
    let macGpu = '';
    if (gpuRenderer && gpuRenderer !== 'N/A') {
      macGpu = ` (${gpuRenderer.replace(/ANGLE \(|Direct3D.*|\)/g, '').trim()})`;
    }
    return {
      fullName: `Apple Mac (MacBook / iMac)${macGpu}`,
      brand: 'Apple',
      deviceType: 'MacBook / PC',
      icon: 'laptop'
    };
  }

  // 4. Windows PC / Laptop
  if (/Windows NT/i.test(ua) || /Win/i.test(platform)) {
    let isLaptop = false;
    let gpuClean = '';
    if (gpuRenderer && gpuRenderer !== 'N/A') {
      gpuClean = gpuRenderer
        .replace(/ANGLE \(/i, '')
        .replace(/,\s*Direct3D.*$/i, '')
        .replace(/\)$/, '')
        .trim();
      if (/Laptop GPU|Iris|Radeon.*Graphics|UHD Graphics|HD Graphics/i.test(gpuClean)) {
        isLaptop = true;
      }
    }
    const label = isLaptop ? 'Laptop Windows' : 'PC / Laptop Windows';
    const withGpu = gpuClean ? `${label} (${gpuClean})` : label;
    return {
      fullName: withGpu,
      brand: 'Windows',
      deviceType: isLaptop ? 'Laptop' : 'PC / Laptop',
      icon: isLaptop ? 'laptop' : 'desktop'
    };
  }

  // 5. Android fallback
  if (/Android/i.test(ua)) {
    if (candidate && candidate !== 'K') {
      return {
        fullName: `Smartphone Android (${candidate})`,
        brand: 'Android',
        deviceType: 'Smartphone',
        icon: 'smartphone'
      };
    }
    return {
      fullName: 'Smartphone Android',
      brand: 'Android',
      deviceType: 'Smartphone',
      icon: 'smartphone'
    };
  }

  // 6. Linux PC
  if (/Linux/i.test(ua)) {
    return {
      fullName: 'Linux PC / Workstation',
      brand: 'Linux',
      deviceType: 'PC',
      icon: 'monitor'
    };
  }

  return {
    fullName: candidate || 'Perangkat Tidak Dikenal',
    brand: 'N/A',
    deviceType: 'Perangkat',
    icon: 'smartphone'
  };
}

function cleanGpuName(gpu) {
  if (!gpu || gpu === 'N/A') return 'N/A';
  return gpu
    .replace(/^ANGLE \(/i, '')
    .replace(/,\s*(?:OpenGL ES|Direct3D|Vulkan).*$/i, '')
    .replace(/\)$/, '')
    .trim();
}

module.exports = {
  resolveDeviceFullName,
  cleanGpuName,
  KNOWN_MODELS
};
