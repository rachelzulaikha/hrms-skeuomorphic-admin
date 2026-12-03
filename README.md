# HRMS Admin Panel - Sistem Informasi Kepegawaian & SDM
**Mata Kuliah:** Pemrograman Web 2 (Client-Side Programming)  
**Tugas:** Tugas Ke 1 (Project-Based Learning)  
**Tema Desain Visual:** *Skeuomorphism* (Classic Executive Leather, Wood & Brass)  
**Teknologi:** HTML5, CSS3 Modern (Custom Skeuomorphic System), Vanilla JavaScript (LocalStorage Engine), Chart.js  

---

## 📌 Ringkasan Proyek
Proyek ini mengimplementasikan antarmuka *Front-End Admin Panel (Back-Office)* untuk **Sistem Informasi Kepegawaian & Sumber Daya Manusia (HRMS)**. Seluruh logika data dan interaksi bekerja secara murni pada sisi peramban (*Client-Side Programming*) dengan persistensi `LocalStorage` tanpa dependensi server backend.

Admin Panel ini dirancang dengan tema visual **Skeuomorphism**, yang mereplikasi wujud dan sensasi fisik perkantoran eksekutif klasik:
1. **Papan Meja Kerja & Map Berkas (Leather & Dossier Cards):** Panel navigasi dengan tekstur kulit berjahit (*saddle stitching*) dan lembar kartu dengan efek bertumpuk (*stacked parchment*).
2. **Tombol Taktil Mekanis 3D:** Tombol berbahan kuningan (*brass*) dan baja (*steel*) dengan efek bevel cahaya atas, bayangan bawah mendalam, dan pergeseran taktil saat diklik (`:active`).
3. **Stempel Tinta Fisik (Rubber Ink Stamps):** Indikator status kepegawaian (TETAP, KONTRAK, PROBATION) dengan sudut kemiringan khas stempel dinas.
4. **Input Bertatah (Debossed / Sunken Fields):** Form isian dengan bayangan inset yang memberi ilusi permukaan kertas yang ditatah.
5. **Widget Jam Analog-Digital:** Jam kerja real-time berbingkai kuningan berkilau.

---

## 🗂️ Struktur Folder Proyek

```
hrms-skeuomorphic-admin/
│
├── docs/
│   └── perancangan.md         <-- Dokumen Milestone 1 (ER-D Mermaid, Sitemap, Design System)
│
├── assets/
│   ├── css/
│   │   └── skeuomorphic.css   <-- Master Design System Skeuomorphism
│   ├── js/
│   │   ├── app.js             <-- Client-Side Engine (LocalStorage CRUD, Clock, CSV Export)
│   │   └── chart-hrms.js      <-- Inisialisasi Grafik Chart.js
│   └── img/                   <-- Direktori aset gambar / logo pendukung
│
├── pages/
│   ├── layout.html            <-- Master Template Slicing (Milestone 2)
│   ├── dashboard.html         <-- Dashboard Eksekutif & Chart (Milestone 3)
│   ├── data-master.html       <-- Tabel Master Pegawai & Modal CRUD (Milestone 3)
│   ├── form.html              <-- Formulir Pendaftaran Pegawai & Validasi JS (Milestone 3)
│   └── laporan.html           <-- Rekapitulasi Cetak & Ekspor Spreadsheet (Milestone 3)
│
├── index.html                 <-- Halaman Utama / Portal Masuk Login Admin
├── PERANCANGAN.md             <-- Salinan Dokumen Perancangan Milestone 1 (Root Discovery)
└── README.md                  <-- Panduan Lengkap Penggunaan & Demonstrasi
```

---

## 🏆 Pemenuhan Milestone Penilaian

### Milestone 1 (Pekan Ke 3): Perencanaan Menu & UI Wireframing
- [x] Dokumen `docs/perancangan.md` & `PERANCANGAN.md` lengkap.
- [x] Hirarki menu komprehensif (Dashboard, Data Master, Formulir, Laporan).
- [x] Konsep ER-D sederhana menggunakan sintaks Mermaid.js.
- [x] Spesifikasi Design System (Palet Warna Kulit & Kuningan, Tipografi, Komponen Taktil).
- [x] Panduan Wireframe Figma & Stitch by Google.

### Milestone 2 (Pekan Ke 5): Slicing & Layouting
- [x] File `pages/layout.html` sebagai Master Template dasar.
- [x] Struktur responsif: Sidebar (Drawer pada layar kecil), Header terpasang jam kerja, Content Body, dan Footer.
- [x] Penerapan CSS Grid & Flexbox murni dengan variabel CSS ramah pemeliharaan.

### Milestone 3 (Pekan Ke 7): Implementasi Komponen & Interaktivitas UI
- [x] **Halaman 1 (Dashboard):** Ringkasan kartu statistik, jam real-time, grafik donat departemen, dan grafik garis tren kehadiran mingguan (Chart.js).
- [x] **Halaman 2 (Data Master):** Tabel data pegawai lengkap dengan filter departemen, pencarian real-time, modal tambah/edit pegawai, dan dialog konfirmasi hapus berkas.
- [x] **Halaman 3 (Formulir):** Formulir registrasi berkas dengan validasi JavaScript interaktif, preview foto, dan penyimpanan otomatis ke LocalStorage.
- [x] **Halaman 4 (Laporan):** Rangkuman rekapitulasi dinas, format siap cetak (`@media print` & `window.print()`), dan ekspor data ke Spreadsheet (CSV).
- [x] **Portal Login (`index.html`):** Validasi kredensial pengguna di client-side dengan notifikasi toast taktil.

---

## 🚀 Cara Menjalankan & Menguji Proyek

1. **Jalankan Langsung di Browser:**
   Buka file `index.html` langsung melalui peramban web (Google Chrome, Firefox, Microsoft Edge, dll).
2. **Menggunakan Visual Studio Code / Live Server:**
   - Buka folder `hrms-skeuomorphic-admin` di VS Code / Antigravity IDE.
   - Klik kanan pada `index.html` -> Pilih **"Open with Live Server"**.
3. **Kredensial Akses Pengujian (Demo):**
   - **NIP / Username:** `admin`
   - **Kata Sandi:** `admin123`
   *(Atau masukkan nama sembarang untuk demonstrasi).*

---

## 🌐 Panduan Upload ke GitHub / GitLab & Deploy ke Vercel

### A. Unggah ke Repositori GitHub / GitLab
```bash
git init
git add .
git commit -m "feat: complete milestone 1-3 skeuomorphic HRMS admin panel"
git branch -M main
git remote add origin https://github.com/USERNAME/hrms-skeuomorphic-admin.git
git push -u origin main
```

### B. Publikasi / Hosting di Vercel atau GitHub Pages
1. **Vercel:**
   - Kunjungi [vercel.com](https://vercel.com) dan login menggunakan akun GitHub.
   - Klik **"Add New..."** -> **"Project"**.
   - Pilih repositori `hrms-skeuomorphic-admin`.
   - Pada kolom *Build & Development Settings*, biarkan default karena proyek menggunakan murni Static HTML/CSS/JS.
   - Klik **Deploy**. Website akan langsung online dan siap didemonstrasikan!
2. **GitHub Pages:**
   - Di repositori GitHub, buka tab **Settings** -> **Pages**.
   - Pada bagian *Branch*, pilih `main` dan folder `/ (root)`.
   - Klik **Save**. URL publik akan dibuat otomatis oleh GitHub.
