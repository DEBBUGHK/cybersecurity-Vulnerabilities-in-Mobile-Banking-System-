function doughnutChart(){
     // Chart.js - Doughnut chart for vulnerability distribution
     document.addEventListener('DOMContentLoaded', function () {
        const ctx = document.getElementById('vulnChart').getContext('2d');
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: [
              'Insecure Data Storage',
              'Man-in-the-Middle',
              'Weak Authentication',
              'Reverse Engineering',
              'Broken Cryptography',
              'Improper Session Handling'
            ],
            datasets: [{
              label: 'Prevalence',
              data: [35, 25, 20, 10, 5, 5],
              backgroundColor: [
                '#f4a261',
                '#2a9d8f',
                '#0a2540',
                '#e76f51',
                '#2d3e50',
                '#8d99ae'
              ],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                position: 'bottom',
              },
              tooltip: {
                callbacks: {
                  label: (context) => `${context.label}: ${context.raw}%`
                }
              }
            }
          }
        });
      });
}

function barChat(){
    // Chart.js initialization
    document.addEventListener('DOMContentLoaded', function () {
        const ctx = document.getElementById('vulnChart1').getContext('2d');
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Insecure Data Storage', 'Man-in-the-Middle', 'Weak Authentication', 'Reverse Engineering', 'Poor Session Handling'],
            datasets: [{
              label: 'Prevalence (%)',
              data: [80, 65, 70, 55, 45],
              backgroundColor: [
                'rgba(244, 162, 97, 0.7)',
                'rgba(42, 157, 143, 0.7)',
                'rgba(10, 37, 64, 0.7)',
                'rgba(231, 111, 81, 0.7)',
                'rgba(45, 62, 80, 0.7)'
              ],
              borderColor: [
                '#f4a261',
                '#2a9d8f',
                '#0a2540',
                '#e76f51',
                '#2d3e50'
              ],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                callbacks: {
                  label: (context) => `${context.raw}% of apps affected`
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                  callback: (value) => value + '%'
                }
              }
            }
          }
        });
      });
}
doughnutChart();
barChat();