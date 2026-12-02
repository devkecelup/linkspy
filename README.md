<p align="center">
  <img src="./assets/banner.svg" alt="KilasLink // LinkSpy Banner" width="100%" />
</p>

<p align="center">
  <strong>Pemendek URL dan Mesin Analitik Telemetri Klik Real-Time berbasis Node.js, Express, dan SQLite.</strong>
</p>

<p align="center">
  <a href="#peringatan-etika-dan-keamanan">Peringatan Etika</a> &bull;
  <a href="#fitur-utama">Fitur Utama</a> &bull;
  <a href="#arsitektur-sistem">Arsitektur</a> &bull;
  <a href="#instalasi-dan-cara-menjalankan">Instalasi</a> &bull;
  <a href="#endpoint-api">Endpoint API</a> &bull;
  <a href="#skema-database">Database</a>
</p>

---

## <img src="./assets/icons/shield-alert.svg" width="20" height="20" align="absmiddle" alt="" /> Peringatan Etika dan Keamanan

<p align="center">
  <img src="./assets/warning-ethics.svg" alt="Peringatan Etika dan Keamanan Penggunaan" width="100%" />
</p>

> [!CAUTION]
> **Tools ini memiliki kemampuan pelacakan tingkat lanjut dan berisiko tinggi apabila disalahgunakan.**
> Pada saat tautan dibuka, halaman perantara (`GET /:code`) mengumpulkan alamat IP publik, perkiraan lokasi geografis dan ISP, model perangkat keras, renderer GPU melalui WebGL, status baterai, resolusi layar, zona waktu, tipe jaringan, serta User-Agent pengunjung. Gunakan perangkat lunak ini **hanya untuk kebaikan, pembelajaran, dan pengujian resmi yang sah**.

### <img src="./assets/icons/check-circle.svg" width="18" height="18" align="absmiddle" alt="" /> Penggunaan yang Diperbolehkan (Untuk Kebaikan)

* **Edukasi dan Riset Keamanan Siber:** Mempelajari bagaimana browser mengekspos metadata klien (User-Agent Client Hints, WebGL, Battery Status API) serta cara memitigasi kebocoran *fingerprinting*.
* **Pengujian Keamanan dan Security Awareness Resmi:** Simulasi audit keamanan atau edukasi kesadaran siber kepada tim/organisasi dengan **persetujuan tertulis dan izin eksplisit** terlebih dahulu.
* **Analitik dan Diagnostik Pribadi:** Menguji perilaku perangkat milik sendiri atau memantau statistik tautan internal secara transparan kepada pengguna yang mengaksesnya.

### <img src="./assets/icons/ban.svg" width="18" height="18" align="absmiddle" alt="" /> Larangan Keras (Jangan Dipakai untuk Hal Tidak Baik)

* **Dilarang keras** dipakai untuk *stalking*, *doxxing*, pengintaian diam-diam, pemerasan, pelecehan, atau pelacakan individu tanpa persetujuan yang sah.
* **Dilarang keras** digunakan untuk *phishing*, *social engineering* yang menipu, penyebaran malware, atau penipuan digital dalam bentuk apa pun.
* **Dilarang** menyebarkan tautan pelacak kepada pihak lain dengan tujuan merugikan privasi, keamanan, atau nama baik seseorang.

### Penafian Tanggung Jawab (Disclaimer)

Seluruh kode dalam repositori ini disediakan apa adanya (*as-is*) untuk tujuan edukasi dan pengembangan teknologi yang bertanggung jawab. Segala konsekuensi, penyalahgunaan, pelanggaran privasi, maupun dampak hukum (termasuk peraturan perlindungan data pribadi dan undang-undang kejahatan siber yang berlaku) sepenuhnya menjadi **tanggung jawab pribadi pengguna**. Jadilah pengguna teknologi yang bijak, amanah, dan bermanfaat bagi sesama.

---

## <img src="./assets/icons/bolt.svg" width="20" height="20" align="absmiddle" alt="" /> Fitur Utama

* **Shortlink Acak dan Kode Kustom**
  Membuat kode acak 4 karakter alfanumerik secara otomatis atau alias kustom (2 hingga 20 karakter huruf, angka, `-`, atau `_`) dengan perlindungan kata kunci sistem tercadang (`api`, `admin`, `static`, `assets`, `public`, dan lainnya).
* **Auto-Shorten Eksternal Berantai dan QR Code**
  Mencoba menghasilkan tautan eksternal ringkas secara berurutan melalui `clck.ru`, `spoo.me`, `tinyurl.com`, hingga `is.gd`, serta menyediakan pembuat QR Code langsung pada antarmuka web.
* **Deteksi Model Perangkat dan Hardware (`device-detector.js`)**
  Memetakan kode model dari header `Sec-CH-UA-Model` (User-Agent Client Hints), fallback User-Agent, tipe platform, resolusi layar, dan nama renderer GPU WebGL menjadi nama perangkat yang mudah dibaca (iQOO, Vivo, Samsung Galaxy, Apple Mac, PC/Laptop Windows, Android, maupun Linux).
* **Resolusi Geolokasi IP dan ISP (`geo-lookup.js`)**
  Mengambil informasi kota, wilayah/provinsi, negara, kode negara, ISP, serta koordinat perkiraan (`lat`, `lon`) melalui `ip-api.com` dengan fallback `ipapi.co` dan caching in-memory, termasuk deteksi otomatis jaringan privat/LAN (`127.0.0.1`, `10.x`, `172.16-31.x`, `192.168.x`).
* **Telemetri Klien Real-Time**
  Menggunakan `navigator.sendBeacon()` (dengan fallback `fetch(..., { keepalive: true })`) sebelum mengalihkan pengunjung ke URL tujuan, mencatat persentase dan status pengisian baterai, resolusi layar, bahasa browser, tipe koneksi (`navigator.connection`), zona waktu, serta referrer.
* **Dashboard Analitik Admin (`/admin`)**
  Menampilkan ringkasan total shortlink, total klik tercatat, tautan terpopuler, rata-rata klik per tautan, pencarian tautan, log riwayat klik secara mendetail, dan penghapusan data.
* **Cloudflare Quick Tunnel Otomatis**
  Saat server dijalankan, aplikasi otomatis memeriksa port metrik `localhost:20241` atau menjalankan `cloudflared tunnel` agar tautan langsung memiliki endpoint publik HTTPS.

---

## <img src="./assets/icons/radar.svg" width="20" height="20" align="absmiddle" alt="" /> Arsitektur Sistem

<p align="center">
  <img src="./assets/architecture.svg" alt="Arsitektur Alur Kerja KilasLink" width="100%" />
</p>

1. Pengguna membuat shortlink dari halaman utama (`/`) melalui `POST /api/shorten`.
2. Ketika pengunjung membuka `GET /:code`, server mengirimkan header `Accept-CH` dan `Critical-CH` agar browser Chromium menyertakan Client Hints resolusi tinggi, lalu merender halaman pengalihan cepat.
3. Skrip sisi klien membaca metrik perangkat (baterai, GPU WebGL, resolusi layar, zona waktu, bahasa, koneksi, dan model perangkat) lalu mengirimkannya ke `POST /api/track-telemetry` sebelum menjalankan `window.location.replace(targetUrl)`.
4. Server mengekstrak IP klien (`cf-connecting-ip` atau `x-forwarded-for`), menyelesaikan nama perangkat via `device-detector.js`, mencari lokasi IP via `geo-lookup.js`, dan menyimpannya ke database SQLite mode WAL (`shortlinks.db`).

---

## <img src="./assets/icons/layers.svg" width="20" height="20" align="absmiddle" alt="" /> Tech Stack

| Komponen | Teknologi | Keterangan |
| :--- | :--- | :--- |
| **Runtime & Server** | Node.js, Express (`^5.3.0`) | HTTP server, routing API, dan halaman pengalihan |
| **Database** | SQLite via `better-sqlite3` (`^13.0.3`) | Penyimpanan lokal mode WAL (`shortlinks.db`) |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript | Tema gelap Cyber Black & Crimson Red, ikon SVG murni |
| **Tunnel Publik** | `cloudflared` (Cloudflare Tunnel) | Eksposur port lokal ke HTTPS publik secara otomatis |
| **Geolokasi IP** | `ip-api.com` & `ipapi.co` | Resolusi kota, provinsi, negara, ISP, dan koordinat |

---

## <img src="./assets/icons/folder.svg" width="20" height="20" align="absmiddle" alt="" /> Struktur Proyek

```text
.
├── assets/                 # Aset SVG banner, diagram arsitektur, dan ikon README
├── public/
│   ├── index.html          # Antarmuka pembuat shortlink dan daftar tautan terbaru
│   ├── admin.html          # Halaman dashboard analitik dan riwayat pelacakan
│   ├── app.js              # Logika frontend, pemanggilan API, QR, dan ikon SVG
│   └── style.css           # Sistem desain Cyber Black & Crimson Red
├── db.js                   # Inisialisasi SQLite WAL, migrasi kolom, dan query transaksi
├── device-detector.js      # Pemetaan kode model perangkat, GPU WebGL, dan platform
├── server.js               # Server Express, rute API, redirect tracker, dan cloudflared
├── start.bat               # Skrip peluncuran cepat server di Windows
├── tunnel.bat              # Skrip peluncuran terpisah untuk Cloudflare Tunnel
├── package.json            # Konfigurasi dependensi dan skrip npm
└── .gitignore              # Pengecualian node_modules, geo-lookup.js, dan database *.db*
```

> [!IMPORTANT]
> **Pembatasan Modul Inti (`geo-lookup.js` Dikecualikan):** Demi mencegah penyalahgunaan langsung oleh pihak yang tidak bertanggung jawab, modul `geo-lookup.js` (resolver geolokasi IP, kota, ISP, dan koordinat) **sengaja tidak disertakan** di repositori publik ini dan masuk dalam `.gitignore`. Untuk keperluan riset, edukasi, atau pengujian resmi berizin, pengembang perlu menyediakan modul `geo-lookup.js` sendiri yang mengekspor fungsi `lookupIpLocation(ip)`.

---

## <img src="./assets/icons/terminal.svg" width="20" height="20" align="absmiddle" alt="" /> Instalasi dan Cara Menjalankan

### Prasyarat

* **Node.js** (disarankan LTS v20 atau lebih baru)
* **Cloudflare Tunnel (`cloudflared`)** *(opsional, dibutuhkan jika ingin URL publik HTTPS otomatis)*

### Langkah Menjalankan

1. **Clone repositori dan masuk ke direktori proyek:**

   ```bash
   git clone https://github.com/devkecelup/linkspy.git
   cd linkspy
   ```

2. **Install dependensi:**

   ```bash
   npm install
   ```

3. **Jalankan server:**

   ```bash
   # Mode standar
   npm start

   # Atau mode development dengan auto-reload
   npm run dev
   ```

4. **Akses aplikasi:**
   * **Halaman Utama:** `http://localhost:3000`
   * **Dashboard Admin:** `http://localhost:3000/admin`
   * **Akses LAN / WiFi:** `http://<IP-Lokal-Anda>:3000` (ditampilkan di terminal saat server aktif)

> [!NOTE]
> Skrip `start.bat`, `tunnel.bat`, serta fungsi `startCloudflaredTunnel()` di `server.js` memiliki contoh path instalasi WinGet lokal Windows. Jika `cloudflared` berada di lokasi berbeda atau sudah terdaftar di `PATH` sistem, server akan otomatis mencoba memanggil perintah `cloudflared` secara langsung. Variabel lingkungan opsional yang didukung: `PORT` (default `3000`) dan `TUNNEL_URL`.

---

## <img src="./assets/icons/network.svg" width="20" height="20" align="absmiddle" alt="" /> Endpoint API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/` | Halaman pemendek URL utama |
| `GET` | `/admin` | Halaman dashboard analitik dan riwayat klik |
| `GET` | `/:code` | Halaman perantara pengumpul telemetri dan pengalihan ke URL tujuan |
| `POST` | `/api/shorten` | Membuat shortlink baru (body: `{ url, customCode }`) |
| `GET` | `/api/links` | Mengambil daftar maksimal 100 shortlink terbaru beserta statistiknya |
| `GET` | `/api/links/:code` | Mengambil detail shortlink dan maksimal 200 riwayat klik terbaru |
| `DELETE` | `/api/links/:code` | Menghapus shortlink beserta seluruh riwayat kliknya |
| `POST` | `/api/track-telemetry` | Mencatat data telemetri klien, geolokasi IP, dan resolusi perangkat |
| `GET` | `/api/network-info` | Mengembalikan URL lokal, LAN, dan URL tunnel aktif |
| `GET` | `/api/shorten-external` | Proxy pemendek URL eksternal (`?url=...`) |

---

## <img src="./assets/icons/database.svg" width="20" height="20" align="absmiddle" alt="" /> Skema Database

Database SQLite (`shortlinks.db`) dibuat otomatis oleh `db.js` saat aplikasi pertama kali dijalankan menggunakan mode `WAL`:

* **Tabel `links`**: menyimpan `id`, `code` (unik), `original_url`, `external_short_url`, `created_at`, `clicks`, dan `last_clicked_at`.
* **Tabel `clicks_history`**: menyimpan `id`, `link_id` (foreign key ke `links.id` dengan `ON DELETE CASCADE`), `clicked_at`, `ip_address`, `user_agent`, `referrer`, `battery_level`, `battery_charging`, `screen_res`, `timezone`, `platform`, `device_model`, `device_full_name`, `gpu_renderer`, `language`, `connection_type`, `city`, `region`, `country`, `isp`, `lat`, dan `lon`.
