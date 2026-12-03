# DOKUMEN PERANCANGAN SISTEM INFORMASI KEPEGAWAIAN & SDM (HRMS)
**Studi Kasus:** Kopi Senja People Operations (Coffee Shop Crew Management)  
**Lead HRD:** Rachel Zulaikha  
**Mata Kuliah:** Pemrograman Web 2 (Client-Side Programming)  
**Milestone 1:** Perencanaan Menu, ER-D & UI Wireframing  
**Tema Visual:** Coklat Susu Modern (Milk Chocolate & Sweet Cream Palette)  

---

## 1. Pendahuluan & Latar Belakang

Sistem Informasi Kepegawaian & SDM (*Human Resource Management System* / HRMS) ini dirancang untuk operasional harian kedai kopi **Kopi Senja** yang mencakup 2 cabang operasional utama: **Cabang BSD** dan **Cabang Kemang**.

Sistem ini memiliki dua peran pengguna (*User Persona*):
1. **HR Lead (Rachel Zulaikha):** Mengelola data master crew, memantau absensi shift harian, melakukan verifikasi dan **approval permohonan izin/cuti/sakit crew**, serta mencetak laporan penggajian (*payroll*).
2. **Pegawai / Barista (Portal Pegawai):** Mengakses data profil kerja, jadwal shift default, serta **mengajukan permohonan izin/cuti/sakit secara mandiri (*Employee Self-Service*)** dan memantau status persetujuan dari HRD Rachel Zulaikha.

---

## 2. Hirarki Menu Navigasi (Sitemap)

```
[Kopi Senja HRMS - Rachel Zulaikha]
│
├── 🔑 1. Login & Portal Switcher (index.html)
│   ├── Autentikasi HRD Rachel Zulaikha
│   └── Tombol Akses Cepat Masuk ke Portal Pegawai
│
├── 📊 2. Dashboard People Ops (pages/dashboard.html)
│   ├── Kartu Statistik Ringkasan (Total Crew, On-Duty, 2 Cabang: BSD & Kemang, Beban Gaji)
│   ├── Jam Digital Realtime Skeuomorphic (WIB)
│   ├── Grafik Distribusi Posisi Tim (Chart.js Barista, Roaster, Cashier, Pastry)
│   ├── Grafik Kehadiran Shift Mingguan (Chart.js)
│   └── Tabel Live Presensi Hari Ini (Cabang BSD & Kemang)
│
├── 👥 3. Data Master Crew (pages/data-master.html)
│   ├── Pencarian Real-Time & Filter Cabang (Cabang BSD / Cabang Kemang)
│   ├── Validasi Ketat: ID Angka saja, Nama Huruf saja, Email Unik
│   ├── Tabel Data Karyawan (Tanpa Foto AI, Mengutamakan Kejelasan Data Teks)
│   ├── Modal Tambah & Edit Data Crew
│   └── Modal Konfirmasi Hapus Data
│
├── ⏱️ 4. Data Absensi Crew (pages/presensi.html)
│   ├── Kartu Status Kehadiran (Tepat Waktu, On-Duty, Terlambat, Izin)
│   ├── Filter Status Kehadiran & Filter Cabang (BSD & Kemang)
│   ├── Tabel Log Presensi Lengkap (Jam Masuk, Jam Keluar, Shift, Catatan)
│   └── Ekspor Data Presensi ke CSV
│
├── ✅ 5. Approval Izin & Cuti (pages/approval.html)
│   ├── Statistik Pengajuan: Menunggu Tindakan, Disetujui, Ditolak
│   ├── Filter Status Approval & Filter Cabang
│   ├── Tabel Antrean Pengajuan Izin/Cuti dari Barista & Kitchen
│   └── Aksi Tindakan: Tombol [Setujui] dan [Tolak] oleh Rachel Zulaikha
│
├── 📝 6. Tambah Data Crew (pages/form.html)
│   ├── Formulir Pendaftaran Crew Baru Cabang BSD & Kemang
│   ├── Validasi Input Client-Side (ID Angka, Nama Alfabet, Email Unik, Kontak, Gaji)
│   └── Notifikasi Sukses Simpan Data via LocalStorage
│
├── 📑 7. Laporan & Payroll (pages/laporan.html)
│   ├── Kop Perusahaan PT Kopi Senja Nusantara
│   ├── Rekapitulasi Gaji per Cabang (BSD & Kemang)
│   ├── Pengesahan Tanda Tangan HRD Rachel Zulaikha
│   ├── Mode Cetak Resmi (@media print)
│   └── Ekspor Data ke File Spreadsheet (CSV)
│
└── ☕ 8. Portal Pegawai / Employee Self-Service (pages/portal-pegawai.html)
    ├── Pengalih Profil Simulasi Pegawai (Pilih Crew #101 - #108)
    ├── Kartu Profil Pegawai, Cabang, Shift & Kuota Cuti
    ├── Formulir Pengajuan Izin Sakit / Cuti Tahunan / Tukar Shift
    ├── Tabel Riwayat Pengajuan Saya & Status Approval HRD (Realtime)
    └── Tombol Navigasi Cepat Kembali ke Panel HRD
```

---

## 3. Konsep ER-D (Mermaid.js)

```mermaid
erDiagram
    CREW ||--o{ PRESENSI_SHIFT : "mencatat"
    CREW ||--o{ PENGAJUAN_IZIN_CUTI : "mengajukan"
    OUTLET_CABANG ||--o{ CREW : "menempatkan"
    SHIFT_KERJA ||--o{ PRESENSI_SHIFT : "mengatur"

    CREW {
        string nip PK "ID Unik Angka (e.g. 101, 102)"
        string nama "Nama crew (alfabet)"
        string role "Role (Barista, Roaster, Cashier, Kitchen)"
        string outlet FK "Cabang BSD / Cabang Kemang"
        string status "TETAP / KONTRAK / PROBATION"
        date tanggal_masuk "Tanggal bergabung"
        number gaji "Gaji pokok bulanan"
        string email UK "Email unik perusahaan"
        string telepon "Kontak WhatsApp"
        string shiftDefault "Shift acuan"
    }

    OUTLET_CABANG {
        string id_outlet PK "Kode cabang"
        string nama_outlet "Cabang BSD / Cabang Kemang"
        string alamat "Alamat outlet operasional"
    }

    SHIFT_KERJA {
        string kode_shift PK "PAGI / SIANG / CLOSING"
        string jam_kerja "07:00 - 15:00 / 12:00 - 20:00 / 15:00 - 23:00"
    }

    PRESENSI_SHIFT {
        string id_presensi PK "ID Presensi"
        string nip FK "ID Crew"
        string shift "Nama shift"
        string jam_masuk "Waktu clock-in"
        string jam_keluar "Waktu clock-out"
        string status_kehadiran "Tepat Waktu / On Duty / Terlambat / Izin"
    }

    PENGAJUAN_IZIN_CUTI {
        string id_pengajuan PK "Kode pengajuan (REQ-XXX)"
        string nip FK "ID Crew pengaju"
        string tipe "Izin Sakit / Cuti Tahunan / Tukar Shift"
        date tanggal_mulai "Tanggal mulai"
        date tanggal_selesai "Tanggal selesai"
        string alasan "Keterangan alasan pengajuan"
        string status "MENUNGGU / DISETUJUI / DITOLAK"
        string responHR "Catatan persetujuan dari Rachel Zulaikha"
    }
```

---

## 4. Spesifikasi Desain & Validasi Client-Side

1. **Tema Warna Coklat Susu (*Creamy Milk Chocolate*):**
   - Background Utama: `#f5ece1` (Creamy Latte Tint)
   - Warna Primer Coksu: `#855535`
   - Warna Coksu Mocha: `#633f26`
   - Warna Coksu Dark: `#462b19`
   - Garis Pembatas (*Border*): `#dac5b2`
   - Elemen Kartu: Putih bersih dengan aksen gradasi coklat susu lembut dan bayangan halus.

2. **Batasan Cabang Realistis:**
   - Hanya **2 Cabang**: **Cabang BSD** dan **Cabang Kemang**.

3. **Aturan Validasi Input Formulir (Client-Side JavaScript):**
   - **ID / NIP Crew:** Hanya boleh berupa karakter angka (tidak boleh huruf, regex `^\d+$`).
   - **Nama Crew:** Hanya boleh berupa huruf alfabet (tidak boleh angka, regex `^[a-zA-Z\s.,']+$`).
   - **Email Crew:** Wajib unik di seluruh sistem (tidak boleh menggunakan email yang sudah terdaftar).

4. **Interaktivitas Client-Side:**
   - Real-time LocalStorage synchronization antara permohonan di **Portal Pegawai** dan verifikasi di **Panel Approval HRD**.
   - Filter tabel instan (status dan cabang) tanpa *page reload*.
   - Ekspor data otomatis ke format spreadsheet CSV.
   - Jam digital real-time dengan satuan WIB.

---
*Dokumen Resmi Perancangan Milestone 1 - Pemrograman Web 2 (Client-Side Programming)*
