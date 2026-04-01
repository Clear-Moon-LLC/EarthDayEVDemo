/**
 * EarthDay EV Calculator — Main Application
 * 
 * Fully static, pre-seeded calculator with:
 * - ZIP code selector with real local data
 * - Category-based vehicle comparison (multi-vehicle per category)
 * - Animated cost projection chart (Chart.js)
 * - Monthly savings breakdown
 * - Carbon emissions comparison
 * - Charger infrastructure assessment
 */

// ═══════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════
const state = {
  selectedZip: null,
  selectedCategory: null,
  selectedEV: null,
  selectedGas: null,
  annualMiles: 13500,
  ownershipYears: 10,
  chargerInstallCost: 1200,
  insuranceDiff: 200,
  evRegFee: 100,
  chart: null
};

// ═══════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initZipCards();
  initCategoryPills();
  initSliders();
  initAdditionalCosts();
  initScrollReveal();
  initHeroCounters();
  
  // Default: select first ZIP and first category
  selectZip(ZIP_PROFILES[0]);
  selectCategory(0);
});

// ═══════════════════════════════════════════════════════
// ZIP CODE CARDS
// ═══════════════════════════════════════════════════════
function initZipCards() {
  const container = document.getElementById('zip-cards');
  container.innerHTML = ZIP_PROFILES.map(z => `
    <div class="zip-card ${z.verdict === 'gas' ? 'verdict-gas' : ''}" data-zip="${z.zip}">
      <div class="zip-card-content">
        <div class="zip-card-city">${z.city}</div>
        <div class="zip-card-state">${z.stateFullName}</div>
        <div class="zip-card-zip">${z.zip}</div>
        <span class="zip-card-verdict ${z.verdict}">
          ${z.verdict === 'ev' ? '⚡ EV Wins' : '⛽ Gas Wins'}
        </span>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.zip-card').forEach(card => {
    card.addEventListener('click', () => {
      const zip = card.dataset.zip;
      const profile = ZIP_PROFILES.find(z => z.zip === zip);
      selectZip(profile);
    });
  });
}

function selectZip(profile) {
  state.selectedZip = profile;

  // Update active card
  document.querySelectorAll('.zip-card').forEach(c => c.classList.remove('active'));
  const activeCard = document.querySelector(`.zip-card[data-zip="${profile.zip}"]`);
  if (activeCard) activeCard.classList.add('active');

  // Show energy display
  const energyDisplay = document.getElementById('energy-display');
  energyDisplay.classList.remove('hidden');

  // Update energy values
  document.getElementById('display-elec-rate').textContent = `$${profile.electricityRate.toFixed(2)}`;
  document.getElementById('display-gas-price').textContent = `$${profile.gasPrice.toFixed(2)}`;
  document.getElementById('display-chargers').textContent = profile.chargersNearby.toLocaleString();

  // Update input fields
  document.getElementById('input-elec-rate').value = profile.electricityRate.toFixed(2);
  document.getElementById('input-gas-price').value = profile.gasPrice.toFixed(2);

  // Update note
  const noteEl = document.getElementById('energy-note');
  const note = profile.verdict === 'ev'
    ? `💡 <strong>${profile.city}, ${profile.state}:</strong> ${profile.whyGreatForEV} <br><em>${profile.localNote}</em>`
    : `⚠️ <strong>${profile.city}, ${profile.state}:</strong> ${profile.whyBadForEV} <br><em>${profile.localNote}</em>`;
  noteEl.innerHTML = note;

  // Update annual miles to match local avg
  if (profile.avgAnnualMiles) {
    state.annualMiles = profile.avgAnnualMiles;
    const milesSlider = document.getElementById('miles-slider');
    milesSlider.value = profile.avgAnnualMiles;
    document.getElementById('miles-value').textContent = profile.avgAnnualMiles.toLocaleString();
  }

  recalculate();
}

// ═══════════════════════════════════════════════════════
// CATEGORY-BASED VEHICLE SELECTORS
// ═══════════════════════════════════════════════════════
function initCategoryPills() {
  const container = document.getElementById('matchup-pills');
  container.innerHTML = VEHICLES.categories.map((cat, i) => 
    `<button class="matchup-pill" data-index="${i}">${cat.icon} ${cat.name}</button>`
  ).join('');

  container.querySelectorAll('.matchup-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectCategory(parseInt(pill.dataset.index));
    });
  });
}

function selectCategory(index) {
  const category = VEHICLES.categories[index];
  state.selectedCategory = category;

  // Update pills
  document.querySelectorAll('.matchup-pill').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.matchup-pill')[index]?.classList.add('active');

  // Filter vehicles for this category
  const categoryEVs = VEHICLES.ev.filter(v => v.categories.includes(category.id));
  const categoryGas = VEHICLES.gas.filter(v => v.categories.includes(category.id));

  // Populate EV dropdown
  const evSelect = document.getElementById('ev-select');
  evSelect.innerHTML = categoryEVs.map(v => 
    `<option value="${v.id}">${v.year} ${v.make} ${v.model} ${v.trim} — $${v.msrp.toLocaleString()}</option>`
  ).join('');

  // Populate Gas dropdown
  const gasSelect = document.getElementById('gas-select');
  gasSelect.innerHTML = categoryGas.map(v => 
    `<option value="${v.id}">${v.year} ${v.make} ${v.model} ${v.trim} — $${v.msrp.toLocaleString()}</option>`
  ).join('');

  // Wire up change listeners (re-attach to handle new options)
  evSelect.onchange = () => {
    state.selectedEV = VEHICLES.ev.find(v => v.id === evSelect.value);
    renderVehicleSpecs();
    recalculate();
  };

  gasSelect.onchange = () => {
    state.selectedGas = VEHICLES.gas.find(v => v.id === gasSelect.value);
    renderVehicleSpecs();
    recalculate();
  };

  // Set defaults for this category
  evSelect.value = category.defaultEV;
  gasSelect.value = category.defaultGas;
  state.selectedEV = VEHICLES.ev.find(v => v.id === category.defaultEV);
  state.selectedGas = VEHICLES.gas.find(v => v.id === category.defaultGas);

  renderVehicleSpecs();
  recalculate();
}

function renderVehicleSpecs() {
  const ev = state.selectedEV;
  const gas = state.selectedGas;

  if (ev) {
    document.getElementById('ev-specs').innerHTML = `
      <div class="spec-row"><span class="spec-label">MSRP</span><span class="spec-value">$${ev.msrp.toLocaleString()}</span></div>
      <div class="spec-row"><span class="spec-label">Efficiency</span><span class="spec-value">${ev.kwhPer100Mi} kWh/100mi</span></div>
      <div class="spec-row"><span class="spec-label">Range</span><span class="spec-value">${ev.rangeMiles} mi</span></div>
      <div class="spec-row"><span class="spec-label">MPGe</span><span class="spec-value">${ev.mpge}</span></div>
      <div class="spec-row"><span class="spec-label">Body</span><span class="spec-value">${ev.bodyStyle}</span></div>
      <div class="spec-row"><span class="spec-label">Drive</span><span class="spec-value">${ev.driveType}</span></div>
    `;
  }

  if (gas) {
    // Calculate miles per tank
    const milesPerTank = Math.round(gas.mpg * gas.tankGallons);
    document.getElementById('gas-specs').innerHTML = `
      <div class="spec-row"><span class="spec-label">MSRP</span><span class="spec-value">$${gas.msrp.toLocaleString()}</span></div>
      <div class="spec-row"><span class="spec-label">Fuel Economy</span><span class="spec-value">${gas.mpg} MPG</span></div>
      <div class="spec-row"><span class="spec-label">Miles/Tank</span><span class="spec-value">${milesPerTank} mi (${gas.tankGallons} gal)</span></div>
      <div class="spec-row"><span class="spec-label">Fuel Type</span><span class="spec-value">${gas.fuelType || 'Regular'}</span></div>
      <div class="spec-row"><span class="spec-label">CO₂</span><span class="spec-value">${gas.co2TailpipeGMi} g/mi</span></div>
      <div class="spec-row"><span class="spec-label">Drive</span><span class="spec-value">${gas.driveType}</span></div>
    `;
  }
}

// ═══════════════════════════════════════════════════════
// SLIDERS
// ═══════════════════════════════════════════════════════
function initSliders() {
  const milesSlider = document.getElementById('miles-slider');
  const yearsSlider = document.getElementById('years-slider');

  milesSlider.addEventListener('input', () => {
    state.annualMiles = parseInt(milesSlider.value);
    document.getElementById('miles-value').textContent = state.annualMiles.toLocaleString();
    recalculate();
  });

  yearsSlider.addEventListener('input', () => {
    state.ownershipYears = parseInt(yearsSlider.value);
    document.getElementById('years-value').textContent = `${state.ownershipYears} years`;
    recalculate();
  });

  // Also listen to energy price input overrides
  document.getElementById('input-elec-rate').addEventListener('change', recalculate);
  document.getElementById('input-gas-price').addEventListener('change', recalculate);
}

function initAdditionalCosts() {
  ['input-charger-install', 'input-insurance-diff', 'input-ev-reg-fee'].forEach(id => {
    document.getElementById(id).addEventListener('change', (e) => {
      if (id === 'input-charger-install') state.chargerInstallCost = parseFloat(e.target.value) || 0;
      if (id === 'input-insurance-diff') state.insuranceDiff = parseFloat(e.target.value) || 0;
      if (id === 'input-ev-reg-fee') state.evRegFee = parseFloat(e.target.value) || 0;
      recalculate();
    });
  });
}

// ═══════════════════════════════════════════════════════
// CALCULATOR ENGINE
// ═══════════════════════════════════════════════════════
function getEffectiveRates() {
  const elecInput = document.getElementById('input-elec-rate');
  const gasInput = document.getElementById('input-gas-price');
  
  return {
    electricityRate: parseFloat(elecInput.value) || state.selectedZip?.electricityRate || 0.15,
    gasPrice: parseFloat(gasInput.value) || state.selectedZip?.gasPrice || 3.50
  };
}

function calculateCosts() {
  const ev = state.selectedEV;
  const gas = state.selectedGas;
  if (!ev || !gas) return null;

  const rates = getEffectiveRates();
  const miles = state.annualMiles;
  const years = state.ownershipYears;
  const inflationRate = ANNUAL_INFLATION_RATE;

  // Build year-by-year cumulative costs
  const evCumulative = [ev.msrp + state.chargerInstallCost];
  const gasCumulative = [gas.msrp];

  let evTotalFuel = 0, evTotalMaint = 0;
  let gasTotalFuel = 0, gasTotalMaint = 0;

  for (let year = 1; year <= years; year++) {
    const inflationMultiplier = Math.pow(1 + inflationRate, year);

    // EV costs for this year
    const evFuelCost = (miles * ev.kwhPer100Mi / 100) * rates.electricityRate * inflationMultiplier;
    const evMaintCost = miles * MAINTENANCE_COSTS.ev * inflationMultiplier;
    const evExtraCosts = state.insuranceDiff + state.evRegFee;
    
    evTotalFuel += evFuelCost;
    evTotalMaint += evMaintCost;

    const evYearCost = evFuelCost + evMaintCost + evExtraCosts;
    evCumulative.push(evCumulative[year - 1] + evYearCost);

    // Gas costs for this year
    const gasFuelCost = (miles / gas.mpg) * rates.gasPrice * inflationMultiplier;
    const gasMaintCostPerMile = gas.type === 'hybrid' ? MAINTENANCE_COSTS.hybrid : MAINTENANCE_COSTS.gas;
    const gasMaintCost = miles * gasMaintCostPerMile * inflationMultiplier;
    
    gasTotalFuel += gasFuelCost;
    gasTotalMaint += gasMaintCost;

    const gasYearCost = gasFuelCost + gasMaintCost;
    gasCumulative.push(gasCumulative[year - 1] + gasYearCost);
  }

  // Find break-even year
  let breakEvenYear = null;
  for (let i = 1; i < evCumulative.length; i++) {
    if (evCumulative[i] <= gasCumulative[i]) {
      breakEvenYear = i;
      break;
    }
  }

  // Calculate totals
  const evTotal = evCumulative[years];
  const gasTotal = gasCumulative[years];
  const totalSavings = gasTotal - evTotal;

  // Annual averages
  const evAnnualFuel = evTotalFuel / years;
  const gasAnnualFuel = gasTotalFuel / years;
  const evAnnualMaint = evTotalMaint / years;
  const gasAnnualMaint = gasTotalMaint / years;

  // Carbon emissions
  const zip = state.selectedZip;
  const gridCO2 = zip ? zip.gridCO2 : 0.35;
  
  const lifetimeMiles = miles * years;
  const evDrivingCO2Tons = (lifetimeMiles * ev.kwhPer100Mi / 100) * gridCO2 / 1000;
  const gasDrivingCO2Tons = (lifetimeMiles / gas.mpg) * CO2_PER_GALLON_KG / 1000;
  
  const evTotalCO2 = ev.co2ManufacturingTons + evDrivingCO2Tons;
  const gasTotalCO2 = gas.co2ManufacturingTons + gasDrivingCO2Tons;

  return {
    evCumulative,
    gasCumulative,
    evTotal,
    gasTotal,
    totalSavings,
    breakEvenYear,
    evAnnualFuel,
    gasAnnualFuel,
    evAnnualMaint,
    gasAnnualMaint,
    evTotalCO2,
    gasTotalCO2,
    evManufacturingCO2: ev.co2ManufacturingTons,
    gasManufacturingCO2: gas.co2ManufacturingTons,
    evDrivingCO2: evDrivingCO2Tons,
    gasDrivingCO2: gasDrivingCO2Tons,
    co2Savings: gasTotalCO2 - evTotalCO2
  };
}

// ═══════════════════════════════════════════════════════
// RECALCULATE & RENDER
// ═══════════════════════════════════════════════════════
function recalculate() {
  const results = calculateCosts();
  if (!results) return;

  renderChart(results);
  renderVerdict(results);
  renderBreakdown(results);
  renderSavings(results);
  renderCarbon(results);
  renderChargerInfo();
}

// ═══════════════════════════════════════════════════════
// CHART
// ═══════════════════════════════════════════════════════
function renderChart(results) {
  const ctx = document.getElementById('cost-chart');
  const labels = Array.from({ length: state.ownershipYears + 1 }, (_, i) => 
    i === 0 ? 'Purchase' : `Year ${i}`
  );

  if (state.chart) {
    state.chart.destroy();
  }

  state.chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: `⚡ ${state.selectedEV.make} ${state.selectedEV.model}`,
          data: results.evCumulative.map(v => Math.round(v)),
          borderColor: '#3cb97a',
          backgroundColor: 'rgba(60, 185, 122, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 7,
          pointBackgroundColor: '#3cb97a',
          pointBorderColor: '#07074e',
          pointBorderWidth: 2
        },
        {
          label: `⛽ ${state.selectedGas.make} ${state.selectedGas.model}`,
          data: results.gasCumulative.map(v => Math.round(v)),
          borderColor: '#eec051',
          backgroundColor: 'rgba(238, 192, 81, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 7,
          pointBackgroundColor: '#eec051',
          pointBorderColor: '#07074e',
          pointBorderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#9ba4b8',
            font: { family: 'Inter', size: 13 },
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: '#0f1040',
          titleColor: '#eef1f6',
          bodyColor: '#9ba4b8',
          borderColor: 'rgba(160, 170, 200, 0.15)',
          borderWidth: 1,
          padding: 14,
          displayColors: true,
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#636d84', font: { family: 'Inter', size: 11 } },
          grid: { color: 'rgba(160, 170, 200, 0.05)' }
        },
        y: {
          ticks: { 
            color: '#636d84',
            font: { family: 'Inter', size: 11 },
            callback: (v) => '$' + (v / 1000).toFixed(0) + 'k'
          },
          grid: { color: 'rgba(160, 170, 200, 0.05)' }
        }
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
// VERDICT
// ═══════════════════════════════════════════════════════
function renderVerdict(results) {
  const card = document.getElementById('verdict-card');
  const evWins = results.totalSavings > 0;
  const savings = Math.abs(results.totalSavings);

  card.className = `verdict-card ${evWins ? 'verdict-ev' : 'verdict-gas'}`;

  if (evWins) {
    card.innerHTML = `
      <div class="verdict-title">⚡ The Electric Vehicle Saves You Money</div>
      <div class="verdict-subtitle">Over ${state.ownershipYears} years of ownership at ${state.annualMiles.toLocaleString()} miles/year</div>
      <div class="verdict-savings">$${savings.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
      <div class="verdict-note">Total savings with the ${state.selectedEV.make} ${state.selectedEV.model}${results.breakEvenYear ? ` · Break-even in year ${results.breakEvenYear}` : ''}</div>
    `;
  } else {
    card.innerHTML = `
      <div class="verdict-title">⛽ The Gas Car Is Cheaper Here</div>
      <div class="verdict-subtitle">Over ${state.ownershipYears} years of ownership at ${state.annualMiles.toLocaleString()} miles/year</div>
      <div class="verdict-savings">$${savings.toLocaleString(undefined, {maximumFractionDigits: 0})} less</div>
      <div class="verdict-note">The ${state.selectedGas.make} ${state.selectedGas.model} costs less over this period${state.selectedZip?.whyBadForEV ? ' — see local conditions below' : ''}</div>
    `;
  }
}

// ═══════════════════════════════════════════════════════
// BREAKDOWN
// ═══════════════════════════════════════════════════════
function renderBreakdown(results) {
  const container = document.getElementById('breakdown-grid');
  const cards = [
    {
      label: 'Purchase Price',
      evVal: `$${state.selectedEV.msrp.toLocaleString()}`,
      gasVal: `$${state.selectedGas.msrp.toLocaleString()}`
    },
    {
      label: `Fuel Cost (${state.ownershipYears} yr avg/yr)`,
      evVal: `$${Math.round(results.evAnnualFuel).toLocaleString()}/yr`,
      gasVal: `$${Math.round(results.gasAnnualFuel).toLocaleString()}/yr`
    },
    {
      label: `Maintenance (${state.ownershipYears} yr avg/yr)`,
      evVal: `$${Math.round(results.evAnnualMaint).toLocaleString()}/yr`,
      gasVal: `$${Math.round(results.gasAnnualMaint).toLocaleString()}/yr`
    },
    {
      label: `Total Cost (${state.ownershipYears} years)`,
      evVal: `$${Math.round(results.evTotal).toLocaleString()}`,
      gasVal: `$${Math.round(results.gasTotal).toLocaleString()}`
    }
  ];

  container.innerHTML = cards.map(c => `
    <div class="breakdown-card">
      <div class="breakdown-card-label">${c.label}</div>
      <div class="breakdown-card-values">
        <div class="breakdown-value">
          <span class="breakdown-value-label">⚡ EV</span>
          <span class="breakdown-value-amount ev-color">${c.evVal}</span>
        </div>
        <div class="breakdown-value">
          <span class="breakdown-value-label">⛽ Gas</span>
          <span class="breakdown-value-amount gas-color">${c.gasVal}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ═══════════════════════════════════════════════════════
// MONTHLY SAVINGS
// ═══════════════════════════════════════════════════════
function renderSavings(results) {
  const container = document.getElementById('savings-cards');
  
  const monthlyFuelSavings = (results.gasAnnualFuel - results.evAnnualFuel) / 12;
  const monthlyMaintSavings = (results.gasAnnualMaint - results.evAnnualMaint) / 12;
  const monthlyTotalSavings = monthlyFuelSavings + monthlyMaintSavings - (state.insuranceDiff / 12) - (state.evRegFee / 12);

  const cards = [
    {
      icon: '⛽',
      title: 'Monthly Fuel Savings',
      value: monthlyFuelSavings,
      note: `Based on ${state.annualMiles.toLocaleString()} mi/yr`
    },
    {
      icon: '🔧',
      title: 'Monthly Maintenance Savings',
      value: monthlyMaintSavings,
      note: 'EV: $0.06/mi vs Gas: $0.10/mi'
    },
    {
      icon: '💰',
      title: 'Net Monthly Savings',
      value: monthlyTotalSavings,
      note: 'After insurance + registration fees'
    }
  ];

  container.innerHTML = cards.map(c => {
    const isPositive = c.value > 0;
    const absVal = Math.abs(c.value);
    return `
      <div class="savings-card">
        <div class="savings-card-icon">${c.icon}</div>
        <div class="savings-card-title">${c.title}</div>
        <div class="savings-card-value ${isPositive ? 'positive' : 'negative'}">
          ${isPositive ? '+' : '-'}$${Math.round(absVal).toLocaleString()}
        </div>
        <div class="savings-card-note">${c.note}</div>
      </div>
    `;
  }).join('');
}

// ═══════════════════════════════════════════════════════
// CARBON EMISSIONS
// ═══════════════════════════════════════════════════════
function renderCarbon(results) {
  const container = document.getElementById('carbon-display');
  const zip = state.selectedZip;
  
  const maxCO2 = Math.max(results.evTotalCO2, results.gasTotalCO2);
  const evPct = (results.evTotalCO2 / maxCO2 * 100).toFixed(0);
  const gasPct = (results.gasTotalCO2 / maxCO2 * 100).toFixed(0);

  const co2Saved = results.co2Savings;
  const treesEquiv = Math.max(0, Math.round(co2Saved / 0.022)); // ~22kg CO2 per tree per year

  container.innerHTML = `
    <div class="carbon-card">
      <div class="carbon-card-header">
        <div class="carbon-card-icon">⚡</div>
        <div class="carbon-card-title">${state.selectedEV.make} ${state.selectedEV.model}</div>
      </div>
      <div class="carbon-bar-container">
        <div class="carbon-bar-label">
          <span>Manufacturing</span>
          <span>${results.evManufacturingCO2.toFixed(1)} tons</span>
        </div>
        <div class="carbon-bar"><div class="carbon-bar-fill ev-fill" style="width: ${(results.evManufacturingCO2 / maxCO2 * 100).toFixed(0)}%"></div></div>
      </div>
      <div class="carbon-bar-container">
        <div class="carbon-bar-label">
          <span>Driving (${state.ownershipYears} yr)</span>
          <span>${results.evDrivingCO2.toFixed(1)} tons</span>
        </div>
        <div class="carbon-bar"><div class="carbon-bar-fill ev-fill" style="width: ${(results.evDrivingCO2 / maxCO2 * 100).toFixed(0)}%"></div></div>
      </div>
      <div class="carbon-total">
        <div class="carbon-total-value" style="color: var(--green-400)">${results.evTotalCO2.toFixed(1)} tons CO₂</div>
        <div class="carbon-total-label">Total over ${state.ownershipYears} years</div>
      </div>
    </div>

    <div class="carbon-card">
      <div class="carbon-card-header">
        <div class="carbon-card-icon">⛽</div>
        <div class="carbon-card-title">${state.selectedGas.make} ${state.selectedGas.model}</div>
      </div>
      <div class="carbon-bar-container">
        <div class="carbon-bar-label">
          <span>Manufacturing</span>
          <span>${results.gasManufacturingCO2.toFixed(1)} tons</span>
        </div>
        <div class="carbon-bar"><div class="carbon-bar-fill gas-fill" style="width: ${(results.gasManufacturingCO2 / maxCO2 * 100).toFixed(0)}%"></div></div>
      </div>
      <div class="carbon-bar-container">
        <div class="carbon-bar-label">
          <span>Driving (${state.ownershipYears} yr)</span>
          <span>${results.gasDrivingCO2.toFixed(1)} tons</span>
        </div>
        <div class="carbon-bar"><div class="carbon-bar-fill gas-fill" style="width: ${(results.gasDrivingCO2 / maxCO2 * 100).toFixed(0)}%"></div></div>
      </div>
      <div class="carbon-total">
        <div class="carbon-total-value" style="color: var(--amber-400)">${results.gasTotalCO2.toFixed(1)} tons CO₂</div>
        <div class="carbon-total-label">Total over ${state.ownershipYears} years</div>
      </div>
    </div>

    <div class="carbon-equivalence">
      ${co2Saved > 0 ? `
        <div class="carbon-trees">${'🌳'.repeat(Math.min(treesEquiv, 20))}</div>
        <div class="carbon-equiv-text">
          Choosing the EV saves <span class="carbon-equiv-value">${co2Saved.toFixed(1)} tons of CO₂</span><br>
          That's equivalent to planting <span class="carbon-equiv-value">${treesEquiv} trees</span> for a year
          ${zip && zip.gridCO2 > 0.5 ? '<br><small style="color: var(--amber-400);">⚠️ Note: Your local grid is coal-heavy. The emissions gap is smaller here.</small>' : ''}
          ${zip && zip.gridCO2 < 0.15 ? '<br><small style="color: var(--green-400);">🌊 Your grid is powered by clean hydro — the EV wins big on emissions!</small>' : ''}
        </div>
      ` : `
        <div class="carbon-trees">⚠️</div>
        <div class="carbon-equiv-text">
          In this location, the EV actually produces <span class="carbon-equiv-value" style="color: var(--red-400)">${Math.abs(co2Saved).toFixed(1)} more tons of CO₂</span><br>
          due to the coal-heavy electric grid (${(zip?.gridCO2 * 1000).toFixed(0)} g CO₂/kWh)
        </div>
      `}
    </div>
  `;
}

// ═══════════════════════════════════════════════════════
// CHARGER INFO
// ═══════════════════════════════════════════════════════
function renderChargerInfo() {
  const zip = state.selectedZip;
  if (!zip) return;

  const container = document.getElementById('charger-info');
  const isGood = zip.chargersNearby > 50;

  container.innerHTML = `
    <div class="charger-stat-card">
      <div class="charger-stat-icon">🔌</div>
      <div class="charger-stat-value">${zip.chargersNearby.toLocaleString()}</div>
      <div class="charger-stat-label">Stations Nearby</div>
    </div>
    <div class="charger-stat-card">
      <div class="charger-stat-icon">⚡</div>
      <div class="charger-stat-value">${zip.dcFastNearby.toLocaleString()}</div>
      <div class="charger-stat-label">DC Fast Chargers</div>
    </div>
    <div class="charger-stat-card">
      <div class="charger-stat-icon">🏠</div>
      <div class="charger-stat-value">${zip.level2Nearby.toLocaleString()}</div>
      <div class="charger-stat-label">Level 2 (Slower)</div>
    </div>

    <div class="charger-networks">
      <div class="charger-networks-title">Charging Networks Available</div>
      <div class="network-tags">
        ${zip.topChargerNetworks.map(n => `<span class="network-tag">${n}</span>`).join('')}
      </div>
    </div>

    <div class="charger-stat-card">
      <div class="charger-stat-icon">🗺️</div>
      <div class="charger-stat-value">${zip.stateChargerTotal.toLocaleString()}</div>
      <div class="charger-stat-label">Statewide Total (${zip.stateFullName})</div>
    </div>

    <div class="charger-assessment ${isGood ? 'good' : 'poor'}">
      <div class="charger-assessment-text">
        ${isGood 
          ? `✅ <strong>${zip.city}'s charging infrastructure is excellent.</strong> With ${zip.chargersNearby} stations nearby (including ${zip.dcFastNearby} DC fast chargers), you'll rarely worry about finding a charge. Most EV owners charge 90%+ at home overnight and only need public chargers on road trips.`
          : `⚠️ <strong>${zip.city}'s charging infrastructure is limited.</strong> With only ${zip.chargersNearby} stations nearby, owning an EV here requires dedicated home charging. Road trips may require careful planning. ${zip.stateChargerTotal < 200 ? `The entire state of ${zip.stateFullName} has only ${zip.stateChargerTotal} public stations.` : ''}`
        }
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════
// SCROLL REVEAL + HERO COUNTERS
// ═══════════════════════════════════════════════════════
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
}

function initHeroCounters() {
  const counters = document.querySelectorAll('.hero-stat-value[data-count]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const duration = 1500;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out expo
    const eased = 1 - Math.pow(2, -10 * progress);
    current = Math.round(eased * target);
    el.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}
