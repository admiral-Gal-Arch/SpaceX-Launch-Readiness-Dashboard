// Launch data
const launchesData = [
  {
    launch_id: 'UP001',
    mission_name: 'Starlink Group 6-88',
    launch_date: '2025-11-15 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'CCAFS SLC-40',
    payload_mass_kg: 15400,
    orbit_type: 'LEO',
    wind_speed_mph: 21.9,
    precipitation_mm: 2.3,
    lightning_risk: 7.8,
    wind_shear: 4.8,
    temperature_f: 73.2,
    humidity_percent: 72.4,
    pressure_hpa: 1013.9,
    cloud_cover_percent: 34.7,
    readiness_score: 0.1,
    go_probability: 0.1,
    no_go_probability: 99.9,
    prediction: 'NO-GO',
    confidence: 'LOW'
  },
  {
    launch_id: 'UP002',
    mission_name: 'GPS III SV06',
    launch_date: '2025-11-18 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'Kennedy LC-39A',
    payload_mass_kg: 4311,
    orbit_type: 'MEO',
    wind_speed_mph: 17.6,
    precipitation_mm: 3.1,
    lightning_risk: 3.2,
    wind_shear: 5.2,
    temperature_f: 79.1,
    humidity_percent: 59.7,
    pressure_hpa: 1008.8,
    cloud_cover_percent: 42.3,
    readiness_score: 100.0,
    go_probability: 100.0,
    no_go_probability: 0.0,
    prediction: 'GO',
    confidence: 'HIGH'
  },
  {
    launch_id: 'UP003',
    mission_name: 'Starlink Group 7-12',
    launch_date: '2025-11-21 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'CCAFS SLC-40',
    payload_mass_kg: 15600,
    orbit_type: 'LEO',
    wind_speed_mph: 11.6,
    precipitation_mm: 1.4,
    lightning_risk: 5.8,
    wind_shear: 4.3,
    temperature_f: 72.6,
    humidity_percent: 68.5,
    pressure_hpa: 1019.9,
    cloud_cover_percent: 54.6,
    readiness_score: 99.2,
    go_probability: 99.2,
    no_go_probability: 0.8,
    prediction: 'GO',
    confidence: 'HIGH'
  },
  {
    launch_id: 'UP004',
    mission_name: 'Crew-9',
    launch_date: '2025-11-24 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'Kennedy LC-39A',
    payload_mass_kg: 13000,
    orbit_type: 'LEO',
    wind_speed_mph: 22.4,
    precipitation_mm: 2.6,
    lightning_risk: 0.7,
    wind_shear: 3.0,
    temperature_f: 62.5,
    humidity_percent: 53.2,
    pressure_hpa: 1016.8,
    cloud_cover_percent: 43.5,
    readiness_score: 100.0,
    go_probability: 100.0,
    no_go_probability: 0.0,
    prediction: 'GO',
    confidence: 'HIGH'
  },
  {
    launch_id: 'UP005',
    mission_name: 'NROL-126',
    launch_date: '2025-11-27 00:00',
    rocket_type: 'Falcon Heavy',
    launch_site: 'Kennedy LC-39A',
    payload_mass_kg: 6200,
    orbit_type: 'GTO',
    wind_speed_mph: 16.6,
    precipitation_mm: 3.9,
    lightning_risk: 7.6,
    wind_shear: 3.5,
    temperature_f: 65.3,
    humidity_percent: 59.2,
    pressure_hpa: 1020.5,
    cloud_cover_percent: 47.7,
    readiness_score: 0.0,
    go_probability: 0.0,
    no_go_probability: 100.0,
    prediction: 'NO-GO',
    confidence: 'LOW'
  },
  {
    launch_id: 'UP006',
    mission_name: 'Starlink Group 6-89',
    launch_date: '2025-11-30 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'CCAFS SLC-40',
    payload_mass_kg: 15400,
    orbit_type: 'LEO',
    wind_speed_mph: 20.5,
    precipitation_mm: 0.9,
    lightning_risk: 3.9,
    wind_shear: 6.9,
    temperature_f: 68.7,
    humidity_percent: 79.0,
    pressure_hpa: 1011.5,
    cloud_cover_percent: 40.6,
    readiness_score: 100.0,
    go_probability: 100.0,
    no_go_probability: 0.0,
    prediction: 'GO',
    confidence: 'HIGH'
  },
  {
    launch_id: 'UP007',
    mission_name: 'Transporter-12',
    launch_date: '2025-12-03 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'VAFB SLC-4E',
    payload_mass_kg: 9800,
    orbit_type: 'SSO',
    wind_speed_mph: 18.4,
    precipitation_mm: 4.9,
    lightning_risk: 2.7,
    wind_shear: 2.1,
    temperature_f: 82.3,
    humidity_percent: 67.1,
    pressure_hpa: 1015.6,
    cloud_cover_percent: 27.8,
    readiness_score: 100.0,
    go_probability: 100.0,
    no_go_probability: 0.0,
    prediction: 'GO',
    confidence: 'HIGH'
  },
  {
    launch_id: 'UP008',
    mission_name: 'Axiom-4',
    launch_date: '2025-12-06 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'Kennedy LC-39A',
    payload_mass_kg: 13000,
    orbit_type: 'LEO',
    wind_speed_mph: 16.3,
    precipitation_mm: 5.5,
    lightning_risk: 5.0,
    wind_shear: 4.7,
    temperature_f: 71.8,
    humidity_percent: 70.1,
    pressure_hpa: 1016.2,
    cloud_cover_percent: 76.9,
    readiness_score: 70.8,
    go_probability: 70.8,
    no_go_probability: 29.2,
    prediction: 'GO',
    confidence: 'MEDIUM'
  },
  {
    launch_id: 'UP009',
    mission_name: 'Starlink Group 7-13',
    launch_date: '2025-12-09 00:00',
    rocket_type: 'Falcon 9',
    launch_site: 'CCAFS SLC-40',
    payload_mass_kg: 15600,
    orbit_type: 'LEO',
    wind_speed_mph: 24.8,
    precipitation_mm: 0.7,
    lightning_risk: 0.8,
    wind_shear: 6.2,
    temperature_f: 63.0,
    humidity_percent: 48.7,
    pressure_hpa: 1016.0,
    cloud_cover_percent: 69.6,
    readiness_score: 99.7,
    go_probability: 99.7,
    no_go_probability: 0.3,
    prediction: 'GO',
    confidence: 'HIGH'
  },
  {
    launch_id: 'UP010',
    mission_name: 'NASA Europa Clipper',
    launch_date: '2025-12-12 00:00',
    rocket_type: 'Falcon Heavy',
    launch_site: 'Kennedy LC-39A',
    payload_mass_kg: 6065,
    orbit_type: 'Heliocentric',
    wind_speed_mph: 20.5,
    precipitation_mm: 5.8,
    lightning_risk: 1.2,
    wind_shear: 4.9,
    temperature_f: 74.6,
    humidity_percent: 65.1,
    pressure_hpa: 1010.2,
    cloud_cover_percent: 21.0,
    readiness_score: 97.8,
    go_probability: 97.8,
    no_go_probability: 2.2,
    prediction: 'GO',
    confidence: 'HIGH'
  }
];

const modelInfo = {
  name: 'Gradient Boosting Classifier',
  accuracy: 89.0,
  training_samples: 500,
  features: [
    { name: 'Precipitation', importance: 29.3 },
    { name: 'Lightning Risk', importance: 26.9 },
    { name: 'Wind Shear', importance: 17.1 },
    { name: 'Wind Speed', importance: 12.8 },
    { name: 'Cloud Cover', importance: 6.6 },
    { name: 'Other factors', importance: 7.3 }
  ]
};

// State management
let filteredLaunches = [...launchesData];
let currentFilters = {
  search: '',
  rocket: 'all',
  site: 'all',
  prediction: 'all'
};
let currentSort = 'date';

// Initialize app
function init() {
  updateStats();
  updateCountdown();
  renderLaunchesTable();
  createCharts();
  setupEventListeners();
  
  // Update time and countdown every second
  setInterval(updateCurrentTime, 1000);
  setInterval(updateCountdown, 1000);
  updateCurrentTime();
}

// Update current time display
function updateCurrentTime() {
  const now = new Date();
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    timeZone: 'GMT'
  };
  document.getElementById('currentTime').textContent = now.toLocaleString('en-US', options) + ' GMT';
}

// Update statistics
function updateStats() {
  const total = filteredLaunches.length;
  const goCount = filteredLaunches.filter(l => l.prediction === 'GO').length;
  const nogoCount = filteredLaunches.filter(l => l.prediction === 'NO-GO').length;
  const avgScore = filteredLaunches.reduce((sum, l) => sum + l.readiness_score, 0) / total;
  
  document.getElementById('totalLaunches').textContent = total;
  document.getElementById('goLaunches').textContent = goCount;
  document.getElementById('nogoLaunches').textContent = nogoCount;
  document.getElementById('avgScore').textContent = avgScore.toFixed(1) + '%';
}

// Update countdown to next launch
function updateCountdown() {
  if (filteredLaunches.length === 0) return;
  
  const nextLaunch = filteredLaunches[0];
  const launchDate = new Date(nextLaunch.launch_date);
  const now = new Date();
  const diff = launchDate - now;
  
  if (diff < 0) {
    document.getElementById('nextLaunchInfo').textContent = 'Launch has passed';
    return;
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
  
  document.getElementById('nextLaunchInfo').textContent = 
    `Next: ${nextLaunch.mission_name} - ${nextLaunch.rocket_type}`;
}

// Render launches table
function renderLaunchesTable() {
  const tbody = document.getElementById('launchesTableBody');
  tbody.innerHTML = '';
  
  filteredLaunches.forEach(launch => {
    const row = document.createElement('tr');
    
    const scoreClass = launch.readiness_score >= 75 ? 'readiness-high' : 
                       launch.readiness_score >= 50 ? 'readiness-medium' : 'readiness-low';
    
    const rocketClass = launch.rocket_type === 'Falcon 9' ? 'rocket-falcon9' : 'rocket-falconheavy';
    const predictionClass = launch.prediction === 'GO' ? 'prediction-go' : 'prediction-nogo';
    const confidenceClass = `confidence-${launch.confidence.toLowerCase()}`;
    
    row.innerHTML = `
      <td><div class="mission-name">${launch.mission_name}</div></td>
      <td>${formatDate(launch.launch_date)}</td>
      <td><span class="rocket-badge ${rocketClass}">${launch.rocket_type}</span></td>
      <td>${launch.launch_site}</td>
      <td>
        <div class="readiness-bar">
          <div class="readiness-fill ${scoreClass}" style="width: ${launch.readiness_score}%">
            ${launch.readiness_score.toFixed(0)}%
          </div>
        </div>
      </td>
      <td>${launch.go_probability.toFixed(1)}%</td>
      <td><span class="prediction-badge ${predictionClass}">${launch.prediction}</span></td>
      <td><span class="confidence-badge ${confidenceClass}">${launch.confidence}</span></td>
      <td>
        <button class="btn btn--primary" onclick="showLaunchDetails('${launch.launch_id}')">
          View Details
        </button>
      </td>
    `;
    
    tbody.appendChild(row);
  });
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Show launch details modal
function showLaunchDetails(launchId) {
  const launch = launchesData.find(l => l.launch_id === launchId);
  if (!launch) return;
  
  const modal = document.getElementById('launchModal');
  const modalBody = document.getElementById('modalBody');
  
  const scoreClass = launch.readiness_score >= 75 ? 'gauge-high' : 
                     launch.readiness_score >= 50 ? 'gauge-medium' : 'gauge-low';
  
  const windWarning = launch.wind_speed_mph > 25 ? 'warning' : '';
  const lightningWarning = launch.lightning_risk > 5 ? 'warning' : '';
  const windShearWarning = launch.wind_shear > 6 ? 'warning' : '';
  
  modalBody.innerHTML = `
    <div class="modal-header">
      <h2>${launch.mission_name}</h2>
      <p>${formatDate(launch.launch_date)}</p>
    </div>
    
    <div class="modal-mission-details">
      <div class="modal-detail-item">
        <div class="modal-detail-label">Rocket Type</div>
        <div class="modal-detail-value">${launch.rocket_type}</div>
      </div>
      <div class="modal-detail-item">
        <div class="modal-detail-label">Launch Site</div>
        <div class="modal-detail-value">${launch.launch_site}</div>
      </div>
      <div class="modal-detail-item">
        <div class="modal-detail-label">Payload Mass</div>
        <div class="modal-detail-value">${launch.payload_mass_kg.toLocaleString()} kg</div>
      </div>
      <div class="modal-detail-item">
        <div class="modal-detail-label">Orbit Type</div>
        <div class="modal-detail-value">${launch.orbit_type}</div>
      </div>
    </div>
    
    <div class="readiness-gauge">
      <div class="gauge-circle ${scoreClass}">
        ${launch.readiness_score.toFixed(1)}%
        <div class="gauge-label">Readiness Score</div>
      </div>
    </div>
    
    <div class="weather-section">
      <h3>Weather Conditions</h3>
      <div class="weather-grid">
        <div class="weather-item ${windWarning}">
          <div class="weather-icon">💨</div>
          <div class="weather-value">${launch.wind_speed_mph.toFixed(1)}</div>
          <div class="weather-label">Wind Speed (mph)</div>
        </div>
        <div class="weather-item">
          <div class="weather-icon">🌧️</div>
          <div class="weather-value">${launch.precipitation_mm.toFixed(1)}</div>
          <div class="weather-label">Precipitation (mm)</div>
        </div>
        <div class="weather-item ${lightningWarning}">
          <div class="weather-icon">⚡</div>
          <div class="weather-value">${launch.lightning_risk.toFixed(1)}</div>
          <div class="weather-label">Lightning Risk</div>
        </div>
        <div class="weather-item ${windShearWarning}">
          <div class="weather-icon">🌪️</div>
          <div class="weather-value">${launch.wind_shear.toFixed(1)}</div>
          <div class="weather-label">Wind Shear</div>
        </div>
        <div class="weather-item">
          <div class="weather-icon">🌡️</div>
          <div class="weather-value">${launch.temperature_f.toFixed(1)}°F</div>
          <div class="weather-label">Temperature</div>
        </div>
        <div class="weather-item">
          <div class="weather-icon">💧</div>
          <div class="weather-value">${launch.humidity_percent.toFixed(1)}%</div>
          <div class="weather-label">Humidity</div>
        </div>
        <div class="weather-item">
          <div class="weather-icon">🎚️</div>
          <div class="weather-value">${launch.pressure_hpa.toFixed(1)}</div>
          <div class="weather-label">Pressure (hPa)</div>
        </div>
        <div class="weather-item">
          <div class="weather-icon">☁️</div>
          <div class="weather-value">${launch.cloud_cover_percent.toFixed(1)}%</div>
          <div class="weather-label">Cloud Cover</div>
        </div>
      </div>
    </div>
    
    <div class="prediction-section">
      <h3>Launch Prediction</h3>
      <div class="prediction-result" style="color: ${launch.prediction === 'GO' ? '#10b981' : '#ef4444'}">
        ${launch.prediction}
      </div>
      <p><strong>Confidence Level:</strong> ${launch.confidence}</p>
      <p><strong>GO Probability:</strong> ${launch.go_probability.toFixed(1)}%</p>
      <p><strong>NO-GO Probability:</strong> ${launch.no_go_probability.toFixed(1)}%</p>
    </div>
  `;
  
  modal.classList.add('active');
}

// Close modal
function closeModal() {
  document.getElementById('launchModal').classList.remove('active');
}

// Apply filters
function applyFilters() {
  filteredLaunches = launchesData.filter(launch => {
    const matchesSearch = launch.mission_name.toLowerCase().includes(currentFilters.search.toLowerCase());
    const matchesRocket = currentFilters.rocket === 'all' || launch.rocket_type === currentFilters.rocket;
    const matchesSite = currentFilters.site === 'all' || launch.launch_site === currentFilters.site;
    const matchesPrediction = currentFilters.prediction === 'all' || launch.prediction === currentFilters.prediction;
    
    return matchesSearch && matchesRocket && matchesSite && matchesPrediction;
  });
  
  applySorting();
  updateStats();
  renderLaunchesTable();
  updateCharts();
}

// Apply sorting
function applySorting() {
  if (currentSort === 'date') {
    filteredLaunches.sort((a, b) => new Date(a.launch_date) - new Date(b.launch_date));
  } else if (currentSort === 'score') {
    filteredLaunches.sort((a, b) => b.readiness_score - a.readiness_score);
  } else if (currentSort === 'name') {
    filteredLaunches.sort((a, b) => a.mission_name.localeCompare(b.mission_name));
  }
}

// Create charts
let scoresChart, predictionChart, featureChart;

function createCharts() {
  // Readiness Scores Chart
  const scoresCtx = document.getElementById('scoresChart').getContext('2d');
  scoresChart = new Chart(scoresCtx, {
    type: 'bar',
    data: {
      labels: filteredLaunches.map(l => l.mission_name),
      datasets: [{
        label: 'Readiness Score',
        data: filteredLaunches.map(l => l.readiness_score),
        backgroundColor: filteredLaunches.map(l => 
          l.readiness_score >= 75 ? '#10b981' : 
          l.readiness_score >= 50 ? '#f59e0b' : '#ef4444'
        ),
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: { color: '#a7a9a9' },
          grid: { color: 'rgba(167, 169, 169, 0.1)' }
        },
        x: {
          ticks: { 
            color: '#a7a9a9',
            maxRotation: 45,
            minRotation: 45
          },
          grid: { display: false }
        }
      }
    }
  });
  
  // Prediction Distribution Chart
  const goCount = filteredLaunches.filter(l => l.prediction === 'GO').length;
  const nogoCount = filteredLaunches.filter(l => l.prediction === 'NO-GO').length;
  
  const predictionCtx = document.getElementById('predictionChart').getContext('2d');
  predictionChart = new Chart(predictionCtx, {
    type: 'doughnut',
    data: {
      labels: ['GO', 'NO-GO'],
      datasets: [{
        data: [goCount, nogoCount],
        backgroundColor: ['#10b981', '#ef4444'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#a7a9a9', font: { size: 14 } }
        }
      }
    }
  });
  
  // Feature Importance Chart
  const featureCtx = document.getElementById('featureChart').getContext('2d');
  featureChart = new Chart(featureCtx, {
    type: 'bar',
    data: {
      labels: modelInfo.features.map(f => f.name),
      datasets: [{
        label: 'Feature Importance (%)',
        data: modelInfo.features.map(f => f.importance),
        backgroundColor: '#32b8c6',
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 35,
          ticks: { color: '#a7a9a9' },
          grid: { color: 'rgba(167, 169, 169, 0.1)' }
        },
        y: {
          ticks: { color: '#a7a9a9' },
          grid: { display: false }
        }
      }
    }
  });
}

// Update charts
function updateCharts() {
  // Update scores chart
  scoresChart.data.labels = filteredLaunches.map(l => l.mission_name);
  scoresChart.data.datasets[0].data = filteredLaunches.map(l => l.readiness_score);
  scoresChart.data.datasets[0].backgroundColor = filteredLaunches.map(l => 
    l.readiness_score >= 75 ? '#10b981' : 
    l.readiness_score >= 50 ? '#f59e0b' : '#ef4444'
  );
  scoresChart.update();
  
  // Update prediction chart
  const goCount = filteredLaunches.filter(l => l.prediction === 'GO').length;
  const nogoCount = filteredLaunches.filter(l => l.prediction === 'NO-GO').length;
  predictionChart.data.datasets[0].data = [goCount, nogoCount];
  predictionChart.update();
}

// Export to CSV
function exportToCSV() {
  const headers = ['Mission Name', 'Launch Date', 'Rocket Type', 'Launch Site', 'Readiness Score', 'GO Probability', 'Prediction', 'Confidence'];
  const rows = filteredLaunches.map(l => [
    l.mission_name,
    l.launch_date,
    l.rocket_type,
    l.launch_site,
    l.readiness_score,
    l.go_probability,
    l.prediction,
    l.confidence
  ]);
  
  let csv = headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.join(',') + '\n';
  });
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'spacex_launch_predictions.csv';
  a.click();
  window.URL.revokeObjectURL(url);
}

// Setup event listeners
function setupEventListeners() {
  // Search
  document.getElementById('searchInput').addEventListener('input', (e) => {
    currentFilters.search = e.target.value;
    applyFilters();
  });
  
  // Filters
  document.getElementById('rocketFilter').addEventListener('change', (e) => {
    currentFilters.rocket = e.target.value;
    applyFilters();
  });
  
  document.getElementById('siteFilter').addEventListener('change', (e) => {
    currentFilters.site = e.target.value;
    applyFilters();
  });
  
  document.getElementById('predictionFilter').addEventListener('change', (e) => {
    currentFilters.prediction = e.target.value;
    applyFilters();
  });
  
  // Sorting
  document.getElementById('sortBy').addEventListener('change', (e) => {
    currentSort = e.target.value;
    applyFilters();
  });
  
  // Refresh button
  document.getElementById('refreshBtn').addEventListener('click', () => {
    location.reload();
  });
  
  // Export button
  document.getElementById('exportBtn').addEventListener('click', exportToCSV);
  
  // Modal close
  document.getElementById('modalClose').addEventListener('click', closeModal);
  
  // Close modal on outside click
  document.getElementById('launchModal').addEventListener('click', (e) => {
    if (e.target.id === 'launchModal') {
      closeModal();
    }
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}