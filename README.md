# Dashboard Analisis Konten TikTok

Dashboard berbahasa Indonesia untuk melihat ringkasan tayangan, likes, komentar, dan sentimen konten TikTok. Data dashboard bisa dibaca publik; pengelolaan data hanya tersedia untuk akun admin Firebase.

## Fitur

- Ringkasan performa dan grafik interaktif.
- Pencarian judul serta filter sentimen.
- Login admin dengan Firebase email/password (tanpa login GitHub).
- Tambah, edit, dan hapus data konten yang tersimpan bersama di Firestore.
- Tampilan responsif untuk desktop dan ponsel.

Data contoh ditampilkan sebelum Firebase dikonfigurasi. Setelah terhubung, data dibaca dan disimpan di koleksi Firestore `konten`.

## Menyiapkan Firebase

1. Buat proyek Firebase dan daftarkan aplikasi web.
2. Aktifkan **Authentication → Email/Password**.
3. Buat akun admin melalui **Authentication → Users → Add user**. Form pendaftaran publik memang tidak disediakan.
4. Buat database Firestore, lalu pasang aturan dari `firestore.rules` melalui **Firestore Database → Rules**.
5. Salin konfigurasi aplikasi web ke `firebase-config.js`. Konfigurasi web Firebase bukan service-account key; jangan pernah menaruh service-account key di situs.
6. Tambahkan domain situs ke **Authentication → Settings → Authorized domains**. Untuk pengujian lokal, tambahkan `localhost`.

Setelah konfigurasi, buka `login.html` untuk masuk. Semua pengunjung tetap dapat membaca dashboard, sementara hanya akun Firebase yang masuk dapat mengubah data. Firestore Rules tetap memverifikasi setiap penulisan di server.

## Menjalankan lokal

Jalankan server HTTP lokal dari folder proyek, misalnya `python3 -m http.server 8000`, lalu buka `http://localhost:8000`. Modul Firebase dan Chart.js memerlukan koneksi internet.

## Publikasi

Workflow GitHub Pages tersedia di `.github/workflows/pages.yml`. GitHub Pages harus diaktifkan di pengaturan repositori. Jika memakai hosting lain, tambahkan domain hosting tersebut ke daftar Authorized domains Firebase.
