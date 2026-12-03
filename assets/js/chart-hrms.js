/**
 * KOPI SENJA PEOPLE & CULTURE - CHART ENGINE
 * Aesthetic Gen Z Doughnut & Bar Charts for Coffee Shop Crew
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Grafik Distribusi Role Crew Coffee Shop
  const deptCanvas = document.getElementById('deptDistributionChart');
  if (deptCanvas && typeof Chart !== 'undefined') {
    const crewList = getCrew();
    
    // Grouping role
    const roleCounts = {
      'Barista & Beverage': 0,
      'Roastery & QC': 0,
      'Kitchen & Pastry': 0,
      'Cashier & Floor': 0,
      'Store Ops & Mgmt': 0
    };

    crewList.forEach(c => {
      const r = c.role.toLowerCase();
      if (r.includes('barista')) roleCounts['Barista & Beverage']++;
      else if (r.includes('roast')) roleCounts['Roastery & QC']++;
      else if (r.includes('pastry') || r.includes('chef') || r.includes('cook')) roleCounts['Kitchen & Pastry']++;
      else if (r.includes('cashier') || r.includes('customer')) roleCounts['Cashier & Floor']++;
      else roleCounts['Store Ops & Mgmt']++;
    });

    new Chart(deptCanvas, {
      type: 'doughnut',
      data: {
        labels: Object.keys(roleCounts),
        datasets: [{
          data: Object.values(roleCounts),
          backgroundColor: [
            '#c88141', // Coffee Caramel
            '#6c5ce7', // Gen Z Lilac
            '#2e7d32', // Matcha Green
            '#ff7675', // Peach Coral
            '#1e1713'  // Espresso Dark
          ],
          borderColor: '#ffffff',
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: {
                family: 'Plus Jakarta Sans',
                size: 11,
                weight: '600'
              },
              color: '#3e2e25',
              padding: 12
            }
          },
          tooltip: {
            backgroundColor: '#1e1713',
            titleColor: '#ff9a8b',
            bodyColor: '#fff',
            borderColor: '#c88141',
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            cornerRadius: 10
          }
        },
        cutout: '68%'
      }
    });
  }

  // 2. Grafik Tren Kehadiran Presensi Crew Mingguan
  const attendanceCanvas = document.getElementById('weeklyAttendanceChart');
  if (attendanceCanvas && typeof Chart !== 'undefined') {
    new Chart(attendanceCanvas, {
      type: 'bar',
      data: {
        labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu (Peak)'],
        datasets: [
          {
            label: 'Shift Pagi (Hadir)',
            data: [6, 6, 5, 6, 6, 8, 8],
            backgroundColor: '#c88141',
            borderRadius: 6
          },
          {
            label: 'Shift Closing (Hadir)',
            data: [5, 5, 6, 6, 7, 8, 9],
            backgroundColor: '#6c5ce7',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              font: {
                family: 'Plus Jakarta Sans',
                size: 11,
                weight: '600'
              },
              color: '#3e2e25'
            }
          },
          tooltip: {
            backgroundColor: '#1e1713',
            titleColor: '#ffeaa7',
            bodyColor: '#fff',
            cornerRadius: 10,
            padding: 10
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(236, 229, 216, 0.6)'
            },
            ticks: {
              color: '#756a63',
              font: {
                family: 'Space Grotesk'
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#756a63',
              font: {
                family: 'Plus Jakarta Sans',
                weight: '600'
              }
            }
          }
        }
      }
    });
  }
});
