# Kerangka Aplikasi Desain Thinking Mental Health

## 1. Tujuan Produk
Aplikasi ini dirancang untuk membantu mahasiswa memantau kondisi mental secara mandiri, menjaga privasi data, dan memperoleh akses cepat ke layanan bantuan kampus ketika dibutuhkan.

## 2. Latar Belakang Masalah
Mahasiswa sering mengalami stres akademik, kecemasan, serta tekanan sosial. Namun, banyak dari mereka enggan menggunakan layanan bantuan karena:
- khawatir data pribadi terekspos,
- merasa malu atau tidak yakin meminta bantuan,
- tidak mengetahui kanal bantuan yang tersedia di kampus,
- sulit memantau perubahan kondisi mental secara konsisten.

## 3. Desain Thinking: Tahap Empathize & Define
### Empathize
- Mahasiswa membutuhkan ruang yang aman dan tidak menghakimi.
- Mereka ingin data kesehatannya terlindungi dengan kontrol penuh terhadap apa yang dibagikan.
- Mereka butuh notifikasi yang sensitif, bukan mengintimidasi.
- Mereka membutuhkan rute bantuan yang jelas dan cepat untuk layanan kampus.

### Define
Problem statement:
> Mahasiswa membutuhkan aplikasi pemantau mental health yang aman, ramah privat, dan menyediakan akses langsung ke layanan dukungan kampus agar mereka merasa didengar, dilindungi, dan termotivasi untuk mengambil langkah yang tepat.

## 4. Tahap Ideate
### Ide utama
1. Check-in harian dengan 3 pertanyaan singkat.
2. Mood trend dan insight berbasis waktu.
3. Mode privasi: data hanya tersimpan di perangkat atau hanya dibagikan saat diizinkan.
4. Bantuan kampus dalam satu akses: konseling, peer support, advokasi, dan darurat.
5. Rekomendasi tindakan yang aman dan sesuai konteks.

### User flow utama
- User membuka aplikasi
- Memilih mood check-in
- Menerima ringkasan kondisi
- Menyaksikan insight mingguan
- Mencari layanan bantuan jika diperlukan
- Mengakses panduan krisis atau kontak resmi kampus

## 5. Tahap Prototype
### Prinsip desain
- Privasi sebagai fitur utama, bukan pengaturan tambahan.
- Bahasa yang empatik dan non-judgmental.
- Visual yang menenangkan dengan skema warna lembut.
- Kejelasan akses bantuan kampus dan fitur darurat.

### Fitur utama pada prototype
- Dashboard ringkasan kesejahteraan harian
- Mood check-in dengan skala 1–5
- Jenis stres dan pola tidur
- Insight mingguan dan habit tracker
- Daftar layanan kampus: konseling, psikolog, peer support, hotline
- Tombol bantuan cepat untuk situasi darurat
- Pengaturan privasi yang mudah dipahami

## 6. Struktur Antarmuka
### Screen 1: Dashboard
- Saldo emosi,
- indikator mood,
- ringkasan aktivitas,
- tombol bantuan cepat.

### Screen 2: Check-in Harian
- Mood rating,
- stress level,
- aktivitas yang memengaruhi kesejahteraan.

### Screen 3: Support Center
- Kategori layanan bantuan kampus,
- status ketersediaan layanan,
- tombol booking atau kontak.

### Screen 4: Privasi & Safety
- Mode data lokal,
- kontrol berbagi data,
- pengingat dan batasan keamanan.

## 7. High-Fidelity Prototype
Prototipe utama menggunakan satu set aset yang juga dilayani oleh server:
- [index.html](index.html)

## 8. Menjalankan Aplikasi (Production-like Auth)
Untuk alur Google Sign-In yang tervalidasi backend, jalankan server Node.js (bukan `python -m http.server`).

### Pasang di Android
MindBloom dapat dipasang sebagai aplikasi web progresif (PWA) dari Chrome Android:
1. Deploy server di alamat HTTPS (atau buka `http://localhost:8010` saat pengembangan).
2. Buka alamat tersebut di Chrome Android dan selesaikan onboarding.
3. Pilih **Pasang MindBloom di perangkat** dari halaman **Profil & Privasi**, atau gunakan menu Chrome **Tambahkan ke layar utama**.

Setelah aset aplikasi pertama kali dimuat, layar aplikasi dapat dibuka offline. Login, sinkronisasi akun, dan layanan AI tetap memerlukan koneksi; respons API dan data akun tidak disimpan di cache offline. Ini adalah PWA, bukan APK native.

Pengguna dapat memilih **Jelajahi tanpa akun** untuk memakai fitur lokal tanpa login. Check-in tamu tersimpan di penyimpanan browser pada perangkat tersebut; Asisten AI memakai respons lokal. Login dan pendaftaran tetap tersedia kapan saja dari halaman Profil.

Asisten tamu menggunakan aturan lokal dengan respons terbatas, termasuk beberapa topik keseharian dan pertanyaan lanjutan sederhana; ini bukan model AI generatif. Pengguna yang login dapat menggunakan AI online bila backend dan penyedia AI dikonfigurasi. Percakapan dan konteks mood/tekanan dikirim ke backend serta penyedia AI saat AI online digunakan; jangan sertakan informasi yang tidak ingin dibagikan. Sinyal risiko tertentu diprioritaskan untuk respons keselamatan lokal, tetapi deteksi tidak mencakup semua ungkapan. Asisten bukan layanan darurat atau pengganti tenaga profesional.

Scan check-in langsung menyimpan hasil di perangkat dan memperbarui ringkasan, riwayat, serta overview. Jam tidur dan langkah bersifat opsional dan dapat diisi sendiri. Tombol impor pada iOS (Apple Health) dan Android (Health Connect) meminta izin baca langkah dan tidur, lalu mengisi langkah sejak awal hari dan data tidur selama 24 jam sebelum impor. Apple Health menghitung durasi tertidur; Health Connect menghitung durasi sesi tidur yang dapat mencakup waktu terjaga. Tinjau angka dan tekan scan untuk menyimpannya; impor tidak berjalan otomatis di latar belakang. Sumber dan waktu impor tampil pada detail indikator. Data kosong tidak membuktikan izin ditolak, karena Apple tidak mengungkap status izin baca. Angka tidur tidak disertakan otomatis dalam konteks Asisten AI. Jika tidak ada data, aplikasi menampilkan data belum tersedia. Skor wellness adalah refleksi dari jawaban, bukan diagnosis atau pengukuran pemulihan. Riwayat tidak disinkronkan antarperangkat atau akun. Kedua integrasi perlu diuji dengan data kesehatan pada perangkat fisik; iOS memerlukan signing HealthKit yang sesuai. Kontak layanan kampus belum dikonfigurasi.

Kebijakan privasi publik tersedia di [GitHub Gist](https://gist.github.com/muhammadtajulfuzari/fedd0ce17f3854d1c81179c97dc04d33); salinan sumbernya ada di [privacy-policy.md](privacy-policy.md). Perbarui keduanya saat fitur atau pemrosesan data berubah.

### Deploy publik mode demo (Render)
1. Masukkan proyek ke **private GitHub repository**. File `.env` dan `.mindbloom-users.json` sudah masuk `.gitignore`; jangan unggah keduanya.
2. Di Render, pilih **New > Blueprint**, hubungkan repository, lalu deploy `render.yaml`.
3. Setelah deploy selesai, gunakan URL HTTPS yang diberikan Render untuk membuka atau memasang PWA dari Chrome Android.

Blueprint ini memakai layanan gratis untuk demo. Render Free memakai filesystem sementara dan server menaruh akun di `.mindbloom-users.json`, jadi akun yang didaftarkan dapat hilang saat layanan tidur atau restart. Jangan gunakan penyimpanan ini untuk data penting; pilih layanan berbayar dengan disk persisten atau pindahkan penyimpanan akun ke database sebelum penggunaan produksi. `SESSION_SECRET` dibuat otomatis oleh Blueprint. Google Sign-In dan AI provider tetap opsional dan dapat dikonfigurasi dari Environment di Render.

### Build APK Android
APK memakai halaman PWA yang di-host di URL HTTPS agar login tetap satu-origin dengan backend. Setelah aplikasi berhasil di-deploy dan URL HTTPS tersedia, jalankan di Mac:
Android build dengan Capacitor 9 membutuhkan Node.js 24+; backend Render memakai dependency produksi saja.
```sh
brew install --cask android-commandlinetools
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"
android sdk install platform-tools
android sdk install platforms/android-37.2
android sdk install build-tools/37.0.0
npm ci
MINDBLOOM_APP_URL=https://URL-RENDER-ANDA.onrender.com npm run android:apk
```

APK debug yang dihasilkan berada di `android/app/build/outputs/apk/debug/app-debug.apk`. Ganti URL contoh dengan URL Render milik Anda. APK ini untuk pemasangan langsung (sideload), bukan publikasi Play Store. Login/daftar membutuhkan backend yang aktif; mode tamu dapat memakai fitur lokal. Jangan memasukkan `.env`, kredensial, atau file akun ke APK atau repository.

### Menjalankan aplikasi iOS
Proyek native Capacitor ada di `ios/App/App.xcodeproj` dan mendukung iOS 16 atau lebih baru. Untuk memasangnya pada iPhone:

1. Pasang Xcode lengkap dari Mac App Store, buka Xcode, dan selesaikan konfigurasi awalnya. Command Line Tools saja tidak cukup.
2. Gunakan Node.js 24+ dan jalankan `npm ci`, lalu `npm run ios:sync`. Tanpa URL backend, aplikasi berjalan sebagai demo mode tamu dan login/daftar tidak tersedia.
3. Jalankan `npm run ios:open`, lalu pada target **App > Signing & Capabilities** pilih Apple ID/Team Anda. Jika bundle identifier sudah dipakai, ubah menjadi identifier unik.
4. Hubungkan iPhone, pilih perangkat di Xcode, aktifkan Developer Mode pada iPhone jika diminta, lalu tekan **Run**. Apple ID gratis dapat digunakan untuk pengujian pribadi dengan batasan Apple; distribusi melalui TestFlight atau App Store memerlukan Apple Developer Program.

Jika backend sudah di-deploy ke HTTPS, jalankan `MINDBLOOM_APP_URL=https://URL-RENDER-ANDA.onrender.com npm run ios:sync` sebelum membuka dan membangun ulang proyek. Jangan memasukkan `.env`, kredensial, atau file akun ke aplikasi. Build dan pemasangan iOS belum diuji tanpa Xcode dan perangkat.

### Prasyarat
- Node.js 18+
- Google OAuth Web Client ID dari Google Cloud Console
- Redis opsional; tanpa Redis, akun lokal tetap tersimpan di `.mindbloom-users.json` (password disimpan sebagai hash).

### Setup
1. Install dependency:
	 - `npm install`
2. Buat file `.env` dari `.env.example`; isi `SESSION_SECRET`. `REDIS_URL` opsional untuk demo lokal.
3. (Opsional, untuk Asisten AI real API) isi salah satu provider:
	 - Groq: `GROQ_API_KEY` (opsional `GROQ_MODEL`, rekomendasi: `llama-3.1-8b-instant`)
	 - OpenAI: `OPENAI_API_KEY` (opsional `OPENAI_MODEL`)
	 - Gemini: `GEMINI_API_KEY` (opsional `GEMINI_MODEL`)
	 - `AI_PROVIDER=groq` untuk memaksa Groq, atau `AI_PROVIDER=auto` untuk fallback otomatis.
4. Jalankan server:
	 - `npm start`
5. Buka aplikasi:
	 - `http://localhost:8010`
	 - Live Server `http://localhost:5500` juga dapat memakai API backend lokal pada port 8010.

### Akun Demo Lintas Browser
1. Jalankan backend dengan `npm start` dan biarkan prosesnya aktif.
2. Buka aplikasi melalui `http://localhost:8010` atau Live Server `http://localhost:5500`, bukan `file://`.
3. Untuk akun baru, pilih **Buat akun**. Akun tidak dibuat secara lokal tanpa backend.
4. Di browser lain pada komputer yang sama, buka alamat aplikasi dan masuk dengan email serta password yang sama.

Akun disimpan oleh backend sehingga tidak bergantung pada `localStorage` browser. Jika Redis tidak digunakan, data akun disimpan di `.mindbloom-users.json` dan file tersebut diabaikan Git. Sesi login bersifat per browser dan perlu login ulang setelah server direstart. Akses dari perangkat lain memerlukan backend yang dapat dijangkau melalui jaringan dan konfigurasi HTTPS/CORS yang sesuai.

### Konfigurasi Google Cloud
Pada OAuth Web Client:
- Authorized JavaScript origins:
	- `http://localhost:8010`
	- `http://localhost:5500` (jika memakai Live Server untuk Google Sign-In)
	- URL HTTPS Render (jika Google Sign-In dipakai setelah deploy)
- Authorized redirect URIs:
	- tidak wajib untuk alur Google Identity Services tombol popup

### Endpoint Backend
- `GET /api/auth/csrf`:
	- Mengambil CSRF token untuk request state-changing.
- `GET /api/auth/google/config`:
	- Mengirim `clientId` ke frontend jika sudah dikonfigurasi.
- `POST /api/auth/register`:
	- Mendaftarkan akun baru (manual) di server. Wajib sebelum login email/password.
- `POST /api/auth/login`:
	- Login hanya untuk akun yang sudah terdaftar, lalu membuat backend session dan mengirim httpOnly cookie.
- `POST /api/auth/google/verify`:
	- Verifikasi ID token Google di backend menggunakan `google-auth-library`, lalu membuat backend session.
- `POST /api/auth/logout`:
	- Menghapus backend session dan meng-clear cookie sesi.
- `GET /api/session/me`:
	- Mengambil identitas user dari sesi aktif (butuh cookie valid).
- `GET /api/private/dashboard`:
	- Endpoint privat khusus user login; dilindungi middleware autentikasi server-side.
- `POST /api/ai/chat`:
	- Endpoint chat Asisten AI. Menerima body `message` + `context`, memanggil Groq/OpenAI/Gemini (jika dikonfigurasi), lalu mengembalikan `reply`.
	- Jika provider AI belum diisi, frontend otomatis fallback ke mode lokal.

### Catatan Keamanan Session
- Cookie sesi bersifat `HttpOnly` dan `SameSite=Lax`.
- Session disimpan di Redis saat `REDIS_URL` dikonfigurasi. Tanpa Redis, session memakai memori proses dan berakhir saat server restart.
- Endpoint state-changing autentikasi dan AI dilindungi CSRF token.
- Endpoint autentikasi memiliki rate limit untuk mencegah brute-force.
- Registrasi memakai email unik; endpoint registrasi tidak dapat menimpa password akun yang sudah ada.

## 9. Kesimpulan
Aplikasi ini menempatkan mahasiswa sebagai pusat pengalaman, dengan pendekatan yang aman, manusiawi, dan sesuai kebutuhan kampus. Fitur privasi dan akses bantuan kampus menjadi pendorong utama agar aplikasi benar-benar bermanfaat dan dapat dipercaya.
