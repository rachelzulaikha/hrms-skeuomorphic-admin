/**
 * KOPI SENJA PEOPLE & CULTURE - CLIENT-SIDE ENGINE (TEMA COKLAT SUSU)
 * HR Lead: Rachel Zulaikha
 * 2 Cabang: Cabang BSD & Cabang Kemang
 * Fitur Tambahan:
 * 1. Approval Izin & Cuti oleh HRD Rachel Zulaikha
 * 2. Portal Khusus Pegawai (Employee Self-Service)
 */

const STORAGE_CREW_KEY = 'KOPISENJA_CREW_DATA_V5';
const STORAGE_ATTENDANCE_KEY = 'KOPISENJA_ATTENDANCE_V5';
const STORAGE_LEAVE_KEY = 'KOPISENJA_LEAVE_DATA_V1';

// 1. DATA MASTER CREW (ID Angka Murni, 2 Cabang: BSD & Kemang)
const INITIAL_CREW = [
  {
    nip: '101',
    nama: 'Fikri Haikal',
    role: 'Head Barista & Trainer',
    outlet: 'Cabang BSD',
    status: 'TETAP',
    shiftDefault: 'Shift Pagi (07:00 - 15:00)',
    tanggalMasuk: '2023-01-10',
    gaji: 7500000,
    email: 'fikri.haikal@kopisenja.id',
    telepon: '0812-9988-1122'
  },
  {
    nip: '102',
    nama: 'Nadira Shafa',
    role: 'Senior Barista',
    outlet: 'Cabang Kemang',
    status: 'TETAP',
    shiftDefault: 'Shift Closing (15:00 - 23:00)',
    tanggalMasuk: '2023-05-15',
    gaji: 5800000,
    email: 'nadira.shafa@kopisenja.id',
    telepon: '0813-4455-6677'
  },
  {
    nip: '103',
    nama: 'Kevin Aditya',
    role: 'Roaster & Quality Control',
    outlet: 'Cabang BSD',
    status: 'TETAP',
    shiftDefault: 'Day Shift (09:00 - 17:00)',
    tanggalMasuk: '2022-11-01',
    gaji: 7200000,
    email: 'kevin.aditya@kopisenja.id',
    telepon: '0857-1122-3344'
  },
  {
    nip: '104',
    nama: 'Giselle Clarissa',
    role: 'Pastry & Kitchen Chef',
    outlet: 'Cabang BSD',
    status: 'TETAP',
    shiftDefault: 'Shift Pagi (06:00 - 14:00)',
    tanggalMasuk: '2023-08-20',
    gaji: 6500000,
    email: 'giselle.clarissa@kopisenja.id',
    telepon: '0878-8877-6655'
  },
  {
    nip: '105',
    nama: 'Rian Pratama',
    role: 'Cashier & Floor Crew',
    outlet: 'Cabang Kemang',
    status: 'KONTRAK',
    shiftDefault: 'Shift Siang (11:00 - 19:00)',
    tanggalMasuk: '2024-02-01',
    gaji: 4800000,
    email: 'rian.pratama@kopisenja.id',
    telepon: '0819-2233-4455'
  },
  {
    nip: '106',
    nama: 'Tiara Andini',
    role: 'Junior Barista',
    outlet: 'Cabang Kemang',
    status: 'PROBATION',
    shiftDefault: 'Shift Pagi (07:00 - 15:00)',
    tanggalMasuk: '2024-08-01',
    gaji: 4500000,
    email: 'tiara.andini@kopisenja.id',
    telepon: '0812-7788-9900'
  },
  {
    nip: '107',
    nama: 'Bagas Wicaksono',
    role: 'Store Supervisor',
    outlet: 'Cabang BSD',
    status: 'TETAP',
    shiftDefault: 'Day Shift (09:00 - 17:00)',
    tanggalMasuk: '2022-09-15',
    gaji: 7000000,
    email: 'bagas.ops@kopisenja.id',
    telepon: '0856-3344-5566'
  },
  {
    nip: '108',
    nama: 'Dion Permana',
    role: 'Barista & Manual Brew',
    outlet: 'Cabang Kemang',
    status: 'KONTRAK',
    shiftDefault: 'Shift Closing (15:00 - 23:00)',
    tanggalMasuk: '2024-03-10',
    gaji: 5000000,
    email: 'dion.permana@kopisenja.id',
    telepon: '0821-6677-8899'
  }
];

// 2. DATA ABSENSI HARI INI
const INITIAL_ATTENDANCE = [
  {
    id: 'ATT-001',
    nip: '101',
    nama: 'Fikri Haikal',
    role: 'Head Barista',
    outlet: 'Cabang BSD',
    shift: 'Shift Pagi (07:00 - 15:00)',
    jamMasuk: '06:52 WIB',
    jamKeluar: '15:05 WIB',
    status: 'TEPAT WAKTU',
    note: 'Opening bar siap'
  },
  {
    id: 'ATT-002',
    nip: '104',
    nama: 'Giselle Clarissa',
    role: 'Pastry & Kitchen',
    outlet: 'Cabang BSD',
    shift: 'Shift Pagi (06:00 - 14:00)',
    jamMasuk: '05:55 WIB',
    jamKeluar: '14:05 WIB',
    status: 'TEPAT WAKTU',
    note: 'Bake pastry pagi siap'
  },
  {
    id: 'ATT-003',
    nip: '105',
    nama: 'Rian Pratama',
    role: 'Cashier & Floor',
    outlet: 'Cabang Kemang',
    shift: 'Shift Siang (11:00 - 19:00)',
    jamMasuk: '11:14 WIB',
    jamKeluar: '--:--',
    status: 'TERLAMBAT (14m)',
    note: 'Macet jalur Antasari'
  },
  {
    id: 'ATT-004',
    nip: '102',
    nama: 'Nadira Shafa',
    role: 'Senior Barista',
    outlet: 'Cabang Kemang',
    shift: 'Shift Closing (15:00 - 23:00)',
    jamMasuk: '14:50 WIB',
    jamKeluar: '--:--',
    status: 'ON DUTY (AKTIF)',
    note: 'Mesin espresso siap'
  },
  {
    id: 'ATT-005',
    nip: '103',
    nama: 'Kevin Aditya',
    role: 'Roaster & QC',
    outlet: 'Cabang BSD',
    shift: 'Day Shift (09:00 - 17:00)',
    jamMasuk: '08:58 WIB',
    jamKeluar: '17:10 WIB',
    status: 'TEPAT WAKTU',
    note: 'Roasting bean BSD'
  },
  {
    id: 'ATT-006',
    nip: '106',
    nama: 'Tiara Andini',
    role: 'Junior Barista',
    outlet: 'Cabang Kemang',
    shift: 'Shift Pagi (07:00 - 15:00)',
    jamMasuk: '06:55 WIB',
    jamKeluar: '15:00 WIB',
    status: 'TEPAT WAKTU',
    note: 'Restock cup & bean siap'
  },
  {
    id: 'ATT-007',
    nip: '107',
    nama: 'Bagas Wicaksono',
    role: 'Store Supervisor',
    outlet: 'Cabang BSD',
    shift: 'Day Shift (09:00 - 17:00)',
    jamMasuk: '08:50 WIB',
    jamKeluar: '17:15 WIB',
    status: 'TEPAT WAKTU',
    note: 'Cek inventory harian'
  },
  {
    id: 'ATT-008',
    nip: '108',
    nama: 'Dion Permana',
    role: 'Barista',
    outlet: 'Cabang Kemang',
    shift: 'Shift Closing (15:00 - 23:00)',
    jamMasuk: '--:--',
    jamKeluar: '--:--',
    status: 'IZIN (SAKIT)',
    note: 'Surat dokter terlampir'
  }
];

// 3. DATA PENGAJUAN IZIN & CUTI (APPROVAL WORKFLOW)
const INITIAL_LEAVE_REQUESTS = [
  {
    id: 'REQ-101',
    nip: '105',
    nama: 'Rian Pratama',
    role: 'Cashier & Floor Crew',
    outlet: 'Cabang Kemang',
    tipe: 'Izin Sakit',
    tanggalMulai: '2026-10-15',
    tanggalSelesai: '2026-10-16',
    alasan: 'Demam tinggi dan flu, istirahat dokter',
    status: 'MENUNGGU', // MENUNGGU | DISETUJUI | DITOLAK
    tanggalPengajuan: '14 Okt 2026, 09:20 WIB',
    responHR: '-'
  },
  {
    id: 'REQ-102',
    nip: '102',
    nama: 'Nadira Shafa',
    role: 'Senior Barista',
    outlet: 'Cabang Kemang',
    tipe: 'Cuti Tahunan',
    tanggalMulai: '2026-10-22',
    tanggalSelesai: '2026-10-24',
    alasan: 'Keperluan keluarga di luar kota',
    status: 'MENUNGGU',
    tanggalPengajuan: '14 Okt 2026, 08:45 WIB',
    responHR: '-'
  },
  {
    id: 'REQ-103',
    nip: '108',
    nama: 'Dion Permana',
    role: 'Barista & Manual Brew',
    outlet: 'Cabang Kemang',
    tipe: 'Izin Sakit',
    tanggalMulai: '2026-10-14',
    tanggalSelesai: '2026-10-14',
    alasan: 'Flu dan batuk',
    status: 'DISETUJUI',
    tanggalPengajuan: '13 Okt 2026, 20:15 WIB',
    responHR: 'Disetujui oleh Rachel Zulaikha'
  }
];

function initCrewStorage() {
  if (!localStorage.getItem(STORAGE_CREW_KEY)) {
    localStorage.setItem(STORAGE_CREW_KEY, JSON.stringify(INITIAL_CREW));
  }
  if (!localStorage.getItem(STORAGE_ATTENDANCE_KEY)) {
    localStorage.setItem(STORAGE_ATTENDANCE_KEY, JSON.stringify(INITIAL_ATTENDANCE));
  }
  if (!localStorage.getItem(STORAGE_LEAVE_KEY)) {
    localStorage.setItem(STORAGE_LEAVE_KEY, JSON.stringify(INITIAL_LEAVE_REQUESTS));
  }
}

function getCrew() {
  initCrewStorage();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CREW_KEY)) || INITIAL_CREW;
  } catch (e) {
    return INITIAL_CREW;
  }
}

function saveCrew(data) {
  localStorage.setItem(STORAGE_CREW_KEY, JSON.stringify(data));
}

function getAttendance() {
  initCrewStorage();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_ATTENDANCE_KEY)) || INITIAL_ATTENDANCE;
  } catch (e) {
    return INITIAL_ATTENDANCE;
  }
}

function saveAttendance(data) {
  localStorage.setItem(STORAGE_ATTENDANCE_KEY, JSON.stringify(data));
}

function getLeaveRequests() {
  initCrewStorage();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_LEAVE_KEY)) || INITIAL_LEAVE_REQUESTS;
  } catch (e) {
    return INITIAL_LEAVE_REQUESTS;
  }
}

function saveLeaveRequests(data) {
  localStorage.setItem(STORAGE_LEAVE_KEY, JSON.stringify(data));
}

function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}

function formatDateIndo(dateStr) {
  if (!dateStr) return '-';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('id-ID', options);
}

function startSkeuoClock() {
  const clockEl = document.getElementById('skeuoClock');
  if (!clockEl) return;
  function update() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${h}:${m}:${s} WIB`;
  }
  update();
  setInterval(update, 1000);
}

function showToast(message, type = 'info') {
  let toast = document.getElementById('skeuoToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'skeuoToast';
    toast.className = 'toast-skeuo';
    document.body.appendChild(toast);
  }

  const icon = type === 'success' ? 'fa-check-circle' : type === 'danger' ? 'fa-exclamation-circle' : 'fa-info-circle';
  toast.innerHTML = `<i class="fas ${icon}" style="font-size: 1.2rem; color: #f5ebe1;"></i> <span>${message}</span>`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

function setupMobileSidebar() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('mobile-open');
    });
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target) && sidebar.classList.contains('mobile-open')) {
        sidebar.classList.remove('mobile-open');
      }
    });
  }
}

function renderStatusStamp(status) {
  const s = (status || '').toUpperCase();
  if (s === 'TETAP') return `<span class="stamp-badge stamp-active"><i class="fas fa-check-circle"></i> TETAP</span>`;
  if (s === 'KONTRAK') return `<span class="stamp-badge stamp-contract"><i class="fas fa-file-contract"></i> KONTRAK</span>`;
  if (s === 'PROBATION') return `<span class="stamp-badge stamp-probation"><i class="fas fa-hourglass-half"></i> PROBATION</span>`;
  return `<span class="stamp-badge stamp-inactive">${s}</span>`;
}

function renderAttendanceBadge(status) {
  const s = (status || '').toUpperCase();
  if (s.includes('TEPAT WAKTU') || s.includes('ON TIME')) {
    return `<span class="stamp-badge stamp-active"><i class="fas fa-check"></i> ${status}</span>`;
  }
  if (s.includes('ON DUTY')) {
    return `<span class="stamp-badge stamp-contract"><i class="fas fa-coffee"></i> ${status}</span>`;
  }
  if (s.includes('TERLAMBAT') || s.includes('LATE')) {
    return `<span class="stamp-badge stamp-probation"><i class="fas fa-clock"></i> ${status}</span>`;
  }
  if (s.includes('SAKIT') || s.includes('IZIN')) {
    return `<span class="stamp-badge stamp-inactive"><i class="fas fa-notes-medical"></i> ${status}</span>`;
  }
  return `<span class="stamp-badge stamp-inactive">${status}</span>`;
}

// Render Badge Approval
function renderApprovalBadge(status) {
  const s = (status || '').toUpperCase();
  if (s === 'DISETUJUI') {
    return `<span class="stamp-badge stamp-active"><i class="fas fa-check-circle"></i> Disetujui</span>`;
  }
  if (s === 'DITOLAK') {
    return `<span class="stamp-badge stamp-inactive"><i class="fas fa-times-circle"></i> Ditolak</span>`;
  }
  return `<span class="stamp-badge stamp-probation"><i class="fas fa-clock"></i> Menunggu Approval</span>`;
}

// =========================================================================
// FITUR APPROVAL OLEH HRD RACHEL ZULAIKHA
// =========================================================================
function approveLeave(reqId) {
  let requests = getLeaveRequests();
  const idx = requests.findIndex(r => r.id === reqId);
  if (idx !== -1) {
    requests[idx].status = 'DISETUJUI';
    requests[idx].responHR = 'Disetujui oleh Rachel Zulaikha';
    saveLeaveRequests(requests);
    showToast(`Pengajuan ${requests[idx].tipe} atas nama [${requests[idx].nama}] telah DISETUJUI!`, 'success');
    renderApprovalTable();
  }
}

function rejectLeave(reqId) {
  let requests = getLeaveRequests();
  const idx = requests.findIndex(r => r.id === reqId);
  if (idx !== -1) {
    requests[idx].status = 'DITOLAK';
    requests[idx].responHR = 'Ditolak oleh Rachel Zulaikha (Kebutuhan shift)';
    saveLeaveRequests(requests);
    showToast(`Pengajuan ${requests[idx].tipe} atas nama [${requests[idx].nama}] DITOLAK.`, 'danger');
    renderApprovalTable();
  }
}

function renderApprovalTable(filterStatus = 'ALL', filterOutlet = 'ALL') {
  const tbody = document.getElementById('approvalTableBody');
  if (!tbody) return;

  const requests = getLeaveRequests();
  const filtered = requests.filter(r => {
    const matchStatus = (filterStatus === 'ALL' || r.status === filterStatus);
    const matchOutlet = (filterOutlet === 'ALL' || r.outlet === filterOutlet);
    return matchStatus && matchOutlet;
  });

  const countPending = requests.filter(r => r.status === 'MENUNGGU').length;
  const countApproved = requests.filter(r => r.status === 'DISETUJUI').length;
  const countRejected = requests.filter(r => r.status === 'DITOLAK').length;

  if (document.getElementById('statPendingLeave')) document.getElementById('statPendingLeave').textContent = `${countPending} Pengajuan`;
  if (document.getElementById('statApprovedLeave')) document.getElementById('statApprovedLeave').textContent = `${countApproved} Disetujui`;
  if (document.getElementById('statRejectedLeave')) document.getElementById('statRejectedLeave').textContent = `${countRejected} Ditolak`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
          <i class="fas fa-check-double" style="font-size: 2rem; margin-bottom: 0.5rem; display: block; color: var(--coksu-primary);"></i>
          Tidak ada permohonan izin atau cuti yang perlu diverifikasi.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map((req, idx) => `
    <tr>
      <td style="font-family: var(--font-mono); font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
      <td>
        <strong style="color: var(--coksu-dark); font-size: 0.95rem; display: block;">${req.nama}</strong>
        <div style="font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono);">ID: #${req.nip} &bull; ${req.role}</div>
      </td>
      <td>
        <span style="font-weight: 600; color: var(--coksu-mocha);">${req.outlet}</span>
      </td>
      <td>
        <span style="background: #fdf5ea; color: var(--coksu-primary); font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 0.8rem;">
          ${req.tipe}
        </span>
      </td>
      <td>
        <div style="font-size: 0.85rem; font-weight: 600; color: var(--coksu-dark);">
          ${formatDateIndo(req.tanggalMulai)} s/d ${formatDateIndo(req.tanggalSelesai)}
        </div>
        <small style="color: var(--text-muted); font-size: 0.75rem;">Diajukan: ${req.tanggalPengajuan}</small>
      </td>
      <td style="font-size: 0.85rem; color: var(--text-muted); max-width: 220px;">
        <em>"${req.alasan}"</em>
      </td>
      <td>
        ${renderApprovalBadge(req.status)}
        <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 3px;">${req.responHR}</div>
      </td>
      <td style="text-align: center;">
        ${req.status === 'MENUNGGU' ? `
          <div style="display: inline-flex; gap: 6px;">
            <button class="btn-skeuo btn-success-skeuo" style="padding: 6px 12px; font-size: 0.8rem;" onclick="approveLeave('${req.id}')" title="Setujui Izin">
              <i class="fas fa-check"></i> Setujui
            </button>
            <button class="btn-skeuo btn-danger-skeuo" style="padding: 6px 12px; font-size: 0.8rem;" onclick="rejectLeave('${req.id}')" title="Tolak Izin">
              <i class="fas fa-times"></i> Tolak
            </button>
          </div>
        ` : `
          <span style="font-size: 0.78rem; color: var(--text-muted);"><i class="fas fa-lock"></i> Selesai</span>
        `}
      </td>
    </tr>
  `).join('');
}

// =========================================================================
// FITUR PORTAL PEGAWAI (EMPLOYEE SELF-SERVICE)
// =========================================================================
function submitEmployeeLeaveRequest(e) {
  if (e) e.preventDefault();

  const nip = document.getElementById('portalNip').value;
  const tipe = document.getElementById('portalLeaveType').value;
  const tglMulai = document.getElementById('portalStartDate').value;
  const tglSelesai = document.getElementById('portalEndDate').value;
  const alasan = document.getElementById('portalReason').value.trim();

  if (!tglMulai || !tglSelesai || !alasan) {
    showToast('Harap isi tanggal dan alasan pengajuan izin!', 'danger');
    return false;
  }

  const crewList = getCrew();
  const crew = crewList.find(c => c.nip === nip);
  if (!crew) return false;

  const now = new Date();
  const timestampStr = `${now.getDate()} Okt ${now.getFullYear()}, ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')} WIB`;

  const newRequest = {
    id: 'REQ-' + Math.floor(100 + Math.random() * 900),
    nip: crew.nip,
    nama: crew.nama,
    role: crew.role,
    outlet: crew.outlet,
    tipe: tipe,
    tanggalMulai: tglMulai,
    tanggalSelesai: tglSelesai,
    alasan: alasan,
    status: 'MENUNGGU',
    tanggalPengajuan: timestampStr,
    responHR: 'Menunggu peninjauan Rachel Zulaikha'
  };

  let requests = getLeaveRequests();
  requests.unshift(newRequest);
  saveLeaveRequests(requests);

  showToast(`Pengajuan ${tipe} berhasil dikirim ke HRD Rachel Zulaikha! ✨`, 'success');
  document.getElementById('portalLeaveForm').reset();
  renderPortalEmployeeData(nip);
  return false;
}

function renderPortalEmployeeData(selectedNip) {
  const crewList = getCrew();
  const crew = crewList.find(c => c.nip === selectedNip) || crewList[0];
  if (!crew) return;

  // Set selected di dropdown pemilih crew
  const picker = document.getElementById('crewPickerSelect');
  if (picker) picker.value = crew.nip;

  // Render info profil pegawai
  if (document.getElementById('portalNip')) document.getElementById('portalNip').value = crew.nip;
  if (document.getElementById('pCrewName')) document.getElementById('pCrewName').textContent = crew.nama;
  if (document.getElementById('pCrewRole')) document.getElementById('pCrewRole').textContent = crew.role;
  if (document.getElementById('pCrewOutlet')) document.getElementById('pCrewOutlet').textContent = crew.outlet;
  if (document.getElementById('pCrewId')) document.getElementById('pCrewId').textContent = `#${crew.nip}`;
  if (document.getElementById('pCrewStatus')) document.getElementById('pCrewStatus').innerHTML = renderStatusStamp(crew.status);
  if (document.getElementById('pCrewEmail')) document.getElementById('pCrewEmail').textContent = crew.email;
  if (document.getElementById('pCrewPhone')) document.getElementById('pCrewPhone').textContent = crew.telepon;
  if (document.getElementById('pCrewShift')) document.getElementById('pCrewShift').textContent = crew.shiftDefault;

  const avatarInitialsEl = document.getElementById('pCrewAvatarInitials');
  if (avatarInitialsEl && crew.nama) {
    const initials = crew.nama.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
    avatarInitialsEl.textContent = initials || '☕';
  }

  // Render tabel riwayat pengajuan izin pegawai ini
  const tbody = document.getElementById('portalMyLeaveTableBody');
  if (tbody) {
    const allRequests = getLeaveRequests();
    const myRequests = allRequests.filter(r => r.nip === crew.nip);

    if (myRequests.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">
            Anda belum pernah mengajukan izin atau cuti.
          </td>
        </tr>
      `;
    } else {
      tbody.innerHTML = myRequests.map((r, idx) => `
        <tr>
          <td style="font-family: var(--font-mono); font-weight: 700;">${idx + 1}</td>
          <td><strong>${r.tipe}</strong></td>
          <td style="font-size: 0.85rem;">${formatDateIndo(r.tanggalMulai)} s/d ${formatDateIndo(r.tanggalSelesai)}</td>
          <td style="font-size: 0.85rem; color: var(--text-muted);">"${r.alasan}"</td>
          <td>
            ${renderApprovalBadge(r.status)}
            <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 2px;">${r.responHR}</div>
          </td>
        </tr>
      `).join('');
    }
  }

  // Render bagian Presensi & Mesin Clock In / Clock Out
  renderEmployeeAttendanceSection(crew.nip);
}

// =========================================================================
// SESI LOGIN PEGAWAI (EMPLOYEE AUTHENTICATION)
// =========================================================================
const STORAGE_EMP_SESSION_KEY = 'KOPISENJA_CURRENT_EMPLOYEE';

function getEmployeeSession() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_EMP_SESSION_KEY));
  } catch (e) {
    return null;
  }
}

function setEmployeeSession(crew) {
  sessionStorage.setItem(STORAGE_EMP_SESSION_KEY, JSON.stringify(crew));
}

function clearEmployeeSession() {
  sessionStorage.removeItem(STORAGE_EMP_SESSION_KEY);
}

function loginEmployee(nipOrEmail, password) {
  const crewList = getCrew();
  const query = (nipOrEmail || '').trim().toLowerCase();
  const found = crewList.find(c => c.nip.toLowerCase() === query || c.email.toLowerCase() === query);

  if (!found) {
    showToast('ID Crew atau Surel tidak ditemukan dalam daftar karyawan!', 'danger');
    return false;
  }

  if ((password || '').trim() !== '1234') {
    showToast('PIN demo tidak sesuai. Gunakan PIN 1234.', 'danger');
    return false;
  }

  setEmployeeSession(found);
  showToast(`Selamat datang, ${found.nama}! Sesi portal berhasil dibuka. ☕✨`, 'success');
  updatePortalSessionUI();
  return true;
}

function quickLoginCrew(nip) {
  const crewList = getCrew();
  const found = crewList.find(c => c.nip === nip);
  if (found) {
    setEmployeeSession(found);
    showToast(`Login sebagai [${found.nama}] (${found.role})`, 'success');
    updatePortalSessionUI();
  }
}

function logoutEmployee() {
  clearEmployeeSession();
  showToast('Sesi pegawai telah berhasil ditutup.', 'info');
  updatePortalSessionUI();
}

function updatePortalSessionUI() {
  const loginView = document.getElementById('portalLoginView');
  const dashView = document.getElementById('portalDashboardView');
  const session = getEmployeeSession();

  if (!loginView || !dashView) {
    const crewList = getCrew();
    if (crewList.length > 0) renderPortalEmployeeData(crewList[0].nip);
    return;
  }

  if (!session) {
    loginView.style.display = 'block';
    dashView.style.display = 'none';
  } else {
    loginView.style.display = 'none';
    dashView.style.display = 'block';

    const sessionBadge = document.getElementById('sessionCrewBadge');
    if (sessionBadge) {
      sessionBadge.textContent = `${session.nama} (#${session.nip})`;
    }

    renderPortalEmployeeData(session.nip);
  }
}

// =========================================================================
// FITUR CLOCK IN / CLOCK OUT (PRESENSI SHIFT PEGAWAI)
// =========================================================================
function getCrewTodayAttendance(nip) {
  const attList = getAttendance();
  return attList.find(a => a.nip === nip) || null;
}

function renderEmployeeAttendanceSection(nip) {
  const att = getCrewTodayAttendance(nip);
  const clockInDisplay = document.getElementById('attClockInTime');
  const clockOutDisplay = document.getElementById('attClockOutTime');
  const statusBadge = document.getElementById('attStatusBadge');
  const btnClockIn = document.getElementById('btnClockIn');
  const btnClockOut = document.getElementById('btnClockOut');
  const noteInput = document.getElementById('attNoteInput');
  const shiftDisplay = document.getElementById('attShiftDisplay');
  const outletDisplay = document.getElementById('attOutletDisplay');

  const crew = getCrew().find(c => c.nip === nip);
  if (crew) {
    if (shiftDisplay) shiftDisplay.textContent = crew.shiftDefault;
    if (outletDisplay) outletDisplay.textContent = crew.outlet;
  }

  if (!statusBadge) return;

  if (!att || !att.jamMasuk || att.jamMasuk === '--:--') {
    // Belum Clock In
    if (clockInDisplay) clockInDisplay.textContent = '--:--';
    if (clockOutDisplay) clockOutDisplay.textContent = '--:--';
    statusBadge.innerHTML = `<span class="stamp-badge stamp-inactive"><i class="fas fa-hourglass-start"></i> Belum Clock In</span>`;
    if (btnClockIn) {
      btnClockIn.disabled = false;
      btnClockIn.classList.remove('btn-disabled');
      btnClockIn.innerHTML = `<i class="fas fa-sign-in-alt"></i> CLOCK IN (Absen Masuk)`;
    }
    if (btnClockOut) {
      btnClockOut.disabled = true;
      btnClockOut.classList.add('btn-disabled');
      btnClockOut.innerHTML = `<i class="fas fa-sign-out-alt"></i> CLOCK OUT (Absen Pulang)`;
    }
  } else if (!att.jamKeluar || att.jamKeluar === '--:--') {
    // Sudah Clock In, Sedang Bertugas (On Duty)
    if (clockInDisplay) clockInDisplay.textContent = att.jamMasuk;
    if (clockOutDisplay) clockOutDisplay.textContent = '--:--';
    statusBadge.innerHTML = `<span class="stamp-badge stamp-contract"><i class="fas fa-coffee"></i> Sedang Bertugas (On Duty: ${att.jamMasuk})</span>`;
    if (btnClockIn) {
      btnClockIn.disabled = true;
      btnClockIn.classList.add('btn-disabled');
      btnClockIn.innerHTML = `<i class="fas fa-check"></i> Sudah Masuk (${att.jamMasuk})`;
    }
    if (btnClockOut) {
      btnClockOut.disabled = false;
      btnClockOut.classList.remove('btn-disabled');
      btnClockOut.innerHTML = `<i class="fas fa-sign-out-alt"></i> CLOCK OUT (Absen Pulang)`;
    }
    if (noteInput && att.note) noteInput.value = att.note;
  } else {
    // Sudah Selesai Shift
    if (clockInDisplay) clockInDisplay.textContent = att.jamMasuk;
    if (clockOutDisplay) clockOutDisplay.textContent = att.jamKeluar;
    statusBadge.innerHTML = `<span class="stamp-badge stamp-active"><i class="fas fa-check-circle"></i> Selesai Shift (${att.jamKeluar})</span>`;
    if (btnClockIn) {
      btnClockIn.disabled = true;
      btnClockIn.classList.add('btn-disabled');
      btnClockIn.innerHTML = `<i class="fas fa-check"></i> Sudah Masuk (${att.jamMasuk})`;
    }
    if (btnClockOut) {
      btnClockOut.disabled = true;
      btnClockOut.classList.add('btn-disabled');
      btnClockOut.innerHTML = `<i class="fas fa-flag-checkered"></i> Shift Selesai (${att.jamKeluar})`;
    }
    if (noteInput && att.note) noteInput.value = att.note;
  }

  // Render log presensi baris
  const logRow = document.getElementById('myAttendanceLogRow');
  if (logRow) {
    if (att) {
      logRow.innerHTML = `
        <tr>
          <td><strong style="color: var(--coksu-dark);">Hari Ini</strong></td>
          <td><span style="font-weight: 600;">${att.shift}</span></td>
          <td style="color: var(--accent-matcha); font-weight: 700; font-family: var(--font-mono);">${att.jamMasuk}</td>
          <td style="color: var(--text-muted); font-weight: 700; font-family: var(--font-mono);">${att.jamKeluar}</td>
          <td>${renderAttendanceBadge(att.status)}</td>
          <td style="font-size: 0.82rem; color: var(--text-muted); font-style: italic;">"${att.note || '-'}"</td>
        </tr>
      `;
    } else {
      logRow.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">
            Belum ada catatan presensi hari ini. Silakan tekan tombol Clock In di atas.
          </td>
        </tr>
      `;
    }
  }
}

function employeeDoClockIn() {
  const nip = document.getElementById('portalNip').value;
  if (!nip) return;

  const crewList = getCrew();
  const crew = crewList.find(c => c.nip === nip);
  if (!crew) return;

  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`;
  const noteEl = document.getElementById('attNoteInput');
  const customNote = noteEl ? noteEl.value.trim() : '';

  let attList = getAttendance();
  const idx = attList.findIndex(a => a.nip === nip);

  if (idx !== -1) {
    if (attList[idx].jamMasuk && attList[idx].jamMasuk !== '--:--') {
      showToast(`Anda sudah clock in pada pukul ${attList[idx].jamMasuk}!`, 'info');
      return;
    }
    attList[idx].jamMasuk = timeStr;
    attList[idx].status = 'ON DUTY';
    if (customNote) attList[idx].note = customNote;
  } else {
    attList.unshift({
      id: 'ATT-' + Math.floor(100 + Math.random() * 900),
      nip: crew.nip,
      nama: crew.nama,
      role: crew.role,
      outlet: crew.outlet,
      shift: crew.shiftDefault,
      jamMasuk: timeStr,
      jamKeluar: '--:--',
      status: 'ON DUTY',
      note: customNote || 'Absen masuk mandiri via Portal Pegawai'
    });
  }

  saveAttendance(attList);
  showToast(`Clock In Berhasil! [${crew.nama}] tercatat masuk pukul ${timeStr}. Selamat bertugas! ☕✨`, 'success');
  renderEmployeeAttendanceSection(nip);
  updateDashboardWidgets();
}

function employeeDoClockOut() {
  const nip = document.getElementById('portalNip').value;
  if (!nip) return;

  const crewList = getCrew();
  const crew = crewList.find(c => c.nip === nip);
  if (!crew) return;

  let attList = getAttendance();
  const idx = attList.findIndex(a => a.nip === nip);

  if (idx === -1 || !attList[idx].jamMasuk || attList[idx].jamMasuk === '--:--') {
    showToast('Anda belum melakukan Clock In. Silakan Clock In terlebih dahulu!', 'danger');
    return;
  }

  if (attList[idx].jamKeluar && attList[idx].jamKeluar !== '--:--') {
    showToast(`Anda sudah melakukan Clock Out pada pukul ${attList[idx].jamKeluar}!`, 'info');
    return;
  }

  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`;

  attList[idx].jamKeluar = timeStr;
  attList[idx].status = 'TEPAT WAKTU';
  saveAttendance(attList);

  showToast(`Clock Out Berhasil! Selesai shift pukul ${timeStr}. Terima kasih atas kerjanya hari ini! ✨`, 'success');
  renderEmployeeAttendanceSection(nip);
  updateDashboardWidgets();
}

// =========================================================================
// TABEL MASTER & VALIDASI (TETAP TERJAGA KETAT)
// =========================================================================
function validateCrewInput(nip, nama, email, role, currentNip = null) {
  // 1. ID Crew hanya angka
  if (!/^\d+$/.test(nip)) {
    showToast('ID / Nomor Crew hanya boleh berupa angka (tidak boleh menggunakan huruf)!', 'danger');
    return false;
  }

  // 2. Nama crew hanya huruf alfabet
  if (!/^[a-zA-Z\s.,']+$/.test(nama)) {
    showToast('Nama crew hanya boleh menggunakan huruf alfabet (tidak boleh mengandung angka)!', 'danger');
    return false;
  }

  // Format Email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Format email tidak valid (harus ada @ dan domain)!', 'danger');
    return false;
  }

  const crewList = getCrew();

  // 3. Email wajib unik
  const duplicateEmail = crewList.find(c => c.email.toLowerCase() === email.toLowerCase() && c.nip !== currentNip);
  if (duplicateEmail) {
    showToast(`Email [${email}] sudah terdaftar! Tidak boleh menggunakan email yang sama.`, 'danger');
    return false;
  }

  // ID Unik
  if (!currentNip) {
    const duplicateId = crewList.find(c => c.nip === nip);
    if (duplicateId) {
      showToast(`ID Crew #${nip} sudah terdaftar! Gunakan nomor lain.`, 'danger');
      return false;
    }
  }

  return true;
}

function handleEmployeeFormSubmit(e) {
  if (e) e.preventDefault();

  const nip = document.getElementById('inputNip').value.trim();
  const nama = document.getElementById('inputNama').value.trim();
  const email = document.getElementById('inputEmail').value.trim();
  const telepon = document.getElementById('inputTelepon').value.trim();
  const outlet = document.getElementById('inputDepartemen').value;
  const role = document.getElementById('inputJabatan').value.trim();
  const status = document.getElementById('inputStatus').value;
  const tanggalMasuk = document.getElementById('inputTanggalMasuk').value;
  const gaji = Number(document.getElementById('inputGaji').value) || 0;

  if (!nip || !nama || !email || !role) {
    showToast('Harap lengkapi semua isian bertanda bintang (*)!', 'danger');
    return false;
  }

  if (!validateCrewInput(nip, nama, email, role, currentEditingNip)) {
    return false;
  }

  let crewList = getCrew();

  if (currentEditingNip) {
    const idx = crewList.findIndex(c => c.nip === currentEditingNip);
    if (idx !== -1) {
      crewList[idx] = { ...crewList[idx], nama, email, telepon, outlet, role, status, tanggalMasuk, gaji };
      saveCrew(crewList);
      showToast(`Data crew [${nama}] berhasil diperbarui!`, 'success');
    }
  } else {
    const newCrew = {
      nip, nama, email, telepon, outlet, role, status, tanggalMasuk, gaji
    };

    crewList.unshift(newCrew);
    saveCrew(crewList);
    showToast(`Crew baru [${nama}] berhasil ditambahkan ke ${outlet}!`, 'success');
  }

  closeEmployeeModal();
  renderEmployeeTable();
  updateDashboardWidgets();
  return false;
}

// Render Tabel Master Crew
function renderEmployeeTable(filterText = '', filterDept = 'ALL') {
  const tbody = document.getElementById('employeeTableBody');
  if (!tbody) return;

  const crewList = getCrew();
  const search = filterText.toLowerCase().trim();

  const filtered = crewList.filter(crew => {
    const matchText = crew.nama.toLowerCase().includes(search) || 
                      crew.nip.toLowerCase().includes(search) || 
                      crew.role.toLowerCase().includes(search);
    const matchDept = (filterDept === 'ALL' || crew.outlet === filterDept);
    return matchText && matchDept;
  });

  const countEl = document.getElementById('recordCount');
  if (countEl) countEl.textContent = `${filtered.length} Crew Ditemukan`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
          <i class="fas fa-search" style="font-size: 1.8rem; margin-bottom: 0.5rem; display: block; color: var(--coksu-primary);"></i>
          Tidak ada data crew yang cocok dengan pencarian.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map((crew) => `
    <tr>
      <td>
        <div style="font-family: var(--font-mono); font-weight: 700; color: var(--coksu-dark);">
          #${crew.nip}
        </div>
        <small style="color: var(--text-muted);">${formatDateIndo(crew.tanggalMasuk)}</small>
      </td>
      <td>
        <strong style="color: var(--coksu-dark); font-size: 0.95rem; display: block;">${crew.nama}</strong>
        <div style="font-size: 0.78rem; color: var(--text-muted);">${crew.email}</div>
      </td>
      <td>
        <span style="font-weight: 600; color: var(--coksu-mocha);">${crew.outlet}</span>
      </td>
      <td>
        <span style="background: #fdf5ea; color: var(--coksu-primary); font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 0.8rem;">
          ${crew.role}
        </span>
      </td>
      <td>${renderStatusStamp(crew.status)}</td>
      <td style="font-family: var(--font-mono); font-weight: 700; color: var(--coksu-dark);">
        ${formatRupiah(crew.gaji)}
      </td>
      <td style="text-align: center;">
        <div style="display: inline-flex; gap: 6px;">
          <button class="btn-skeuo btn-steel" style="padding: 6px 10px; font-size: 0.8rem;" onclick="openEditModal('${crew.nip}')" title="Sunting Data Crew">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-skeuo btn-danger-skeuo" style="padding: 6px 10px; font-size: 0.8rem;" onclick="confirmDeleteModal('${crew.nip}', '${crew.nama.replace(/'/g, "\\'")}')" title="Hapus Crew">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// Render Tabel Presensi
function renderAttendanceTable(filterStatus = 'ALL', filterOutlet = 'ALL') {
  const tbody = document.getElementById('attendanceTableBody');
  if (!tbody) return;

  const attList = getAttendance();
  const filtered = attList.filter(item => {
    const matchStatus = (filterStatus === 'ALL' || item.status.includes(filterStatus));
    const matchOutlet = (filterOutlet === 'ALL' || item.outlet === filterOutlet);
    return matchStatus && matchOutlet;
  });

  const countEl = document.getElementById('attendanceCount');
  if (countEl) countEl.textContent = `${filtered.length} Data Absen Hari Ini`;

  tbody.innerHTML = filtered.map((item, idx) => `
    <tr>
      <td style="font-family: var(--font-mono); font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
      <td>
        <strong style="color: var(--coksu-dark); font-size: 0.95rem; display: block;">${item.nama}</strong>
        <div style="font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono);">ID: #${item.nip} &bull; ${item.role}</div>
      </td>
      <td>
        <span style="font-weight: 600; color: var(--coksu-mocha);">${item.outlet}</span>
      </td>
      <td>
        <span style="background: var(--bg-hover); color: var(--coksu-dark); padding: 3px 8px; border-radius: 6px; font-size: 0.78rem; font-weight: 600;">
          ${item.shift}
        </span>
      </td>
      <td style="font-family: var(--font-mono); font-weight: 700; color: var(--accent-matcha);">
        ${item.jamMasuk}
      </td>
      <td style="font-family: var(--font-mono); font-weight: 700; color: var(--text-muted);">
        ${item.jamKeluar}
      </td>
      <td>${renderAttendanceBadge(item.status)}</td>
      <td>
        <span style="font-size: 0.8rem; color: var(--text-muted); font-style: italic;">"${item.note}"</span>
      </td>
    </tr>
  `).join('');
}

let pendingDeleteNip = null;
function confirmDeleteModal(nip, nama) {
  pendingDeleteNip = nip;
  const modal = document.getElementById('deleteConfirmModal');
  const targetText = document.getElementById('deleteTargetText');
  if (targetText) {
    targetText.innerHTML = `Yakin ingin menghapus data:<br><strong style="color: #c0392b; font-size: 1.05rem;">${nama} (ID: #${nip})</strong>? Tindakan ini permanen.`;
  }
  if (modal) modal.classList.add('active');
}

function closeDeleteModal() {
  pendingDeleteNip = null;
  const modal = document.getElementById('deleteConfirmModal');
  if (modal) modal.classList.remove('active');
}

function executeDeleteEmployee() {
  if (!pendingDeleteNip) return;
  let crewList = getCrew();
  crewList = crewList.filter(c => c.nip !== pendingDeleteNip);
  saveCrew(crewList);

  showToast(`Data crew #${pendingDeleteNip} telah dihapus!`, 'success');
  closeDeleteModal();
  renderEmployeeTable();
  updateDashboardWidgets();
}

function updateDashboardWidgets() {
  const crewList = getCrew();
  const attList = getAttendance();
  const leaveList = getLeaveRequests();

  const totalEl = document.getElementById('statTotalEmployees');
  const activeEl = document.getElementById('statActiveEmployees');
  const payrollEl = document.getElementById('statTotalPayroll');
  const deptCountEl = document.getElementById('statDeptCount');
  const pendingLeaveEl = document.getElementById('statPendingLeaveBadge');

  if (totalEl) totalEl.textContent = crewList.length;
  if (activeEl) {
    const onDutyCount = attList.filter(a => a.status.includes('TEPAT') || a.status.includes('ON DUTY')).length;
    activeEl.textContent = `${onDutyCount} On-Duty`;
  }
  if (payrollEl) {
    const totalSalary = crewList.reduce((acc, curr) => acc + (curr.gaji || 0), 0);
    payrollEl.textContent = formatRupiah(totalSalary);
  }
  if (deptCountEl) {
    deptCountEl.textContent = `2 Cabang (BSD & Kemang)`;
  }
  if (pendingLeaveEl) {
    const countPending = leaveList.filter(r => r.status === 'MENUNGGU').length;
    pendingLeaveEl.textContent = countPending;
  }
}

function exportToSpreadsheet() {
  const crewList = getCrew();
  const headers = ['ID Crew', 'Nama Lengkap', 'Surel', 'Telepon', 'Cabang Outlet', 'Role / Jabatan', 'Status', 'Tgl Masuk', 'Gaji Pokok'];
  const rows = crewList.map(c => [
    `"${c.nip}"`, `"${c.nama}"`, `"${c.email}"`, `"${c.telepon}"`, `"${c.outlet}"`, `"${c.role}"`, `"${c.status}"`, `"${c.tanggalMasuk}"`, c.gaji
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `data_crew_kopisenja_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('File CSV berhasil diunduh!', 'success');
}

function exportAttendanceToSpreadsheet() {
  const attList = getAttendance();
  const headers = ['ID Crew', 'Nama Crew', 'Role', 'Cabang Outlet', 'Shift Kerja', 'Jam Masuk', 'Jam Keluar', 'Status Kehadiran', 'Catatan'];
  const rows = attList.map(a => [
    `"${a.nip}"`, `"${a.nama}"`, `"${a.role}"`, `"${a.outlet}"`, `"${a.shift}"`, `"${a.jamMasuk}"`, `"${a.jamKeluar}"`, `"${a.status}"`, `"${a.note}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `presensi_crew_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('File absensi CSV berhasil diunduh!', 'success');
}

function protectAdminSession() {
  const path = window.location.pathname.toLowerCase();
  const isAdminPage = /(dashboard|data-master|form|laporan|presensi|approval|layout)\.html$/.test(path);
  const isAuthenticated = sessionStorage.getItem('HRMS_AUTH');

  if (isAdminPage && !isAuthenticated) {
    window.location.replace('../index.html');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  protectAdminSession();
  document.querySelectorAll('a[href="../index.html"], a[href="../../index.html"]').forEach(link => {
    link.addEventListener('click', () => {
      sessionStorage.removeItem('HRMS_AUTH');
      clearEmployeeSession();
    });
  });
  initCrewStorage();
  startSkeuoClock();
  setupMobileSidebar();

  updateDashboardWidgets();

  // Search & Filter Crew Table
  const searchInput = document.getElementById('searchEmployeeInput');
  const deptFilter = document.getElementById('filterDepartmentSelect');
  if (searchInput || deptFilter) {
    renderEmployeeTable();
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderEmployeeTable(e.target.value, deptFilter ? deptFilter.value : 'ALL');
      });
    }
    if (deptFilter) {
      deptFilter.addEventListener('change', (e) => {
        renderEmployeeTable(searchInput ? searchInput.value : '', e.target.value);
      });
    }
  }

  // Attendance Table Initializer
  const attStatusFilter = document.getElementById('attStatusFilter');
  const attOutletFilter = document.getElementById('attOutletFilter');
  if (document.getElementById('attendanceTableBody')) {
    renderAttendanceTable();
    if (attStatusFilter) {
      attStatusFilter.addEventListener('change', () => {
        renderAttendanceTable(attStatusFilter.value, attOutletFilter ? attOutletFilter.value : 'ALL');
      });
    }
    if (attOutletFilter) {
      attOutletFilter.addEventListener('change', () => {
        renderAttendanceTable(attStatusFilter ? attStatusFilter.value : 'ALL', attOutletFilter.value);
      });
    }
  }

  // Approval Table Initializer
  const appStatusFilter = document.getElementById('appStatusFilter');
  const appOutletFilter = document.getElementById('appOutletFilter');
  if (document.getElementById('approvalTableBody')) {
    renderApprovalTable();
    if (appStatusFilter) {
      appStatusFilter.addEventListener('change', () => {
        renderApprovalTable(appStatusFilter.value, appOutletFilter ? appOutletFilter.value : 'ALL');
      });
    }
    if (appOutletFilter) {
      appOutletFilter.addEventListener('change', () => {
        renderApprovalTable(appStatusFilter ? appStatusFilter.value : 'ALL', appOutletFilter.value);
      });
    }
  }

  // Employee Portal Initializer
  initEmployeePortal();
});

function initEmployeePortal() {
  const picker = document.getElementById('crewPickerSelect');
  const tableBody = document.getElementById('portalMyLeaveTableBody');
  const loginView = document.getElementById('portalLoginView');
  if (!picker && !tableBody && !loginView) return;

  const crewList = getCrew();
  if (picker && crewList.length > 0) {
    picker.innerHTML = crewList.map(c => `
      <option value="${c.nip}">#${c.nip} - ${c.nama} (${c.role} &bull; ${c.outlet})</option>
    `).join('');

    picker.addEventListener('change', (e) => {
      const selectedCrew = crewList.find(c => c.nip === e.target.value);
      if (selectedCrew) {
        setEmployeeSession(selectedCrew);
      }
      renderPortalEmployeeData(e.target.value);
    });
  }

  const empLoginForm = document.getElementById('employeeLoginForm');
  if (empLoginForm) {
    empLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idOrEmail = document.getElementById('empLoginId').value;
      const pwd = document.getElementById('empLoginPin').value;
      loginEmployee(idOrEmail, pwd);
    });
  }

  const leaveForm = document.getElementById('portalLeaveForm');
  if (leaveForm) {
    leaveForm.addEventListener('submit', (e) => {
      submitEmployeeLeaveRequest(e);
    });
  }

  const today = new Date().toISOString().split('T')[0];
  const startInput = document.getElementById('portalStartDate');
  const endInput = document.getElementById('portalEndDate');
  if (startInput) startInput.min = today;
  if (endInput) endInput.min = today;

  // Initialize view state based on session
  updatePortalSessionUI();
}
