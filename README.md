# Beranda Profil & Tugas

Website statis berisi profil, galeri foto, dan lima tugas kuliah. Semua formulir, spreadsheet, dashboard, file Excel, dan README repositori GitHub **tampil langsung di halaman** tanpa perlu pindah ke link lain.

## Struktur folder

```
├── index.html
├── style.css
├── script.js          ← semua data & link diisi di sini (bagian CONFIG)
├── README.md
├── assets/foto/       ← foto_profil_nabila.jpg, foto_diri_nabila.jpg, iwak_kocak.jpg, kampus_fpik_ulm.jpg
└── files/             ← file Excel PIECES (.xlsx)
```

## Cara mengisi

Buka `script.js`, edit objek `CONFIG` di bagian atas:

1. **Biodata**: ubah nama, NIM, dan data lainnya di `profil`.
2. **Foto**: taruh file di `assets/foto/` dan sesuaikan nama file serta keterangan di `galeri`.
3. **Tugas**: isi `url` pada setiap item. Item kosong tampil sebagai placeholder.
4. **File Excel PIECES (Tugas 3)**: taruh file `.xlsx` di folder `files/`, lalu sesuaikan nama file pada `url`.
   Contoh: `files/pieces-shopeepay.xlsx`.

## Link apa yang dipakai

| Jenis | Link yang ditempel | Syarat agar tampil |
|---|---|---|
| Google Form | link form (`.../forms/d/e/.../viewform`) | Gunakan link panjang, **bukan** `forms.gle`. Form harus bisa diisi oleh siapa saja. |
| Google Spreadsheet | link spreadsheet | Bagikan: **Siapa saja yang memiliki link → Pelihat**. Atau pakai *File → Bagikan → Publikasikan ke web*. |
| Looker Studio | link laporan (`.../reporting/.../page/...`) | Bagikan laporan: **Siapa saja yang memiliki link → Pelihat**. Link otomatis diubah ke mode embed. |
| Excel (PIECES) | path file di `files/` atau link Google Drive | Tampil lewat Office Online Viewer, sehingga **hanya berfungsi setelah situs online** di GitHub Pages. |
| GitHub | link repositori (`https://github.com/user/repo`) | Repositori harus **public**. README-nya ditampilkan langsung; ada tombol "Buka di GitHub". |

> GitHub tidak mengizinkan halamannya dibuka di dalam iframe, jadi yang ditampilkan langsung adalah isi README repositori.

## Cara upload ke GitHub dan mengaktifkan GitHub Pages

1. Buat repositori baru di GitHub (public), misalnya `portofolio`.
2. Upload semua isi folder ini (drag-and-drop lewat **Add file → Upload files**, atau dengan `git`):
   ```bash
   git init
   git add .
   git commit -m "Beranda profil dan tugas"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portofolio.git
   git push -u origin main
   ```
3. Buka **Settings → Pages**, pada *Source* pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Situs tampil di `https://USERNAME.github.io/portofolio/`.

## Catatan

- Jika membuka `index.html` langsung dari komputer, tampilan Excel dan README GitHub belum muncul. Gunakan versi GitHub Pages.
- Setelah mengubah `script.js`, tekan `Ctrl + F5` untuk memuat ulang cache.
- Tampilan otomatis mengikuti mode terang/gelap perangkat dan responsif untuk HP.
