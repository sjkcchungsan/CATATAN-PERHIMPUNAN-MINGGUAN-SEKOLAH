# CATATAN PERHIMPUNAN MINGGUAN SEKOLAH — PWA

PWA ini ialah halaman pintu masuk sahaja. Ia tidak mengubah sistem laporan sedia ada atau folder Google Drive.

## Pautan yang digunakan
- Isi laporan: https://tinyurl.com/yxv57apu
- Dokumentasi: https://drive.google.com/drive/folders/1XVerLqXz-_ZThYx_HrbWJ3bedVL7tt0s

## Kandungan
- `index.html` — halaman utama dan dua butang
- `styles.css` — reka bentuk responsif
- `app.js` — arahan pemasangan PWA
- `manifest.webmanifest` — nama dan tetapan aplikasi
- `sw.js` — cache halaman utama untuk dibuka semula ketika offline
- `icons/` — logo sekolah PNG dan ikon aplikasi

## Cara percuma menerbitkan menggunakan GitHub Pages
1. Log masuk ke GitHub dan cipta repository baharu, contohnya `catatan-perhimpunan-pwa`.
2. Extract ZIP ini. Muat naik semua fail dan folder di dalam folder `catatan-perhimpunan-pwa` ke bahagian root repository (jangan muat naik ZIP sahaja).
3. Pada repository, buka **Settings → Pages**.
4. Di bahagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/(root)`, kemudian tekan **Save**.
6. Tunggu GitHub Pages menerbitkan laman. URL biasanya berbentuk `https://USERNAME.github.io/catatan-perhimpunan-pwa/`.
7. Buka URL tersebut melalui Chrome Android atau Safari iPhone, kemudian pilih **Install app / Add to Home Screen**.

## Nota penting
- PWA perlu dihoskan melalui HTTPS (GitHub Pages menyediakan HTTPS).
- Sambungan internet diperlukan untuk membuka sistem laporan dan Google Drive.
- Halaman utama PWA boleh dicache untuk dibuka offline, tetapi kedua-dua sistem luaran tidak boleh digunakan tanpa internet.
- Folder Google Drive masih tertakluk kepada kebenaran akaun Google. Pastikan akaun guru diberi akses yang sesuai.
- Jika pautan laporan atau folder berubah pada masa hadapan, kemas kini `href` pada butang berkaitan dalam `index.html`.
- Google Fonts digunakan sebagai peningkatan tipografi; jika tiada internet, halaman akan menggunakan fon sistem.
