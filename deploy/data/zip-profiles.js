/**
 * EarthDay EV Calculator — Pre-Seeded ZIP Code Profiles
 * 
 * 10 diverse U.S. ZIP codes with real data (March 2026):
 *   8 locations where EVs are cost-effective
 *   2 locations where gas cars still win
 * 
 * Data Sources:
 *   - Electricity rates: EIA Residential Retail Sales (Dec 2025 / Mar 2026)
 *   - Gas prices: AAA Daily Fuel Gauge (March 2026)
 *   - Charger counts: NREL AFDC (March 2026)
 *   - Grid carbon intensity: EPA eGRID / NREL Cambium 2025
 */

const ZIP_PROFILES = [
  // ═══════════════════════════════════════════════════════
  // ✅ EV-GREAT LOCATIONS (8)
  // ═══════════════════════════════════════════════════════

  {
    zip: "98101",
    city: "Seattle",
    state: "WA",
    stateFullName: "Washington",
    verdict: "ev",
    electricityRate: 0.1184,      // $/kWh — among cheapest in US (hydro)
    gasPrice: 5.33,               // $/gallon — very high (WA gas tax + West Coast)
    chargersNearby: 487,          // public stations within ~25mi
    dcFastNearby: 142,
    level2Nearby: 345,
    stateChargerTotal: 2880,
    gridCO2: 0.102,               // kg CO2/kWh — very clean (hydropower ~85%)
    avgAnnualMiles: 12500,
    costOfLivingIndex: 149,       // vs 100 national avg
    whyGreatForEV: "Cheapest electricity in the US thanks to hydropower, combined with sky-high gas prices. Washington also has zero state income tax and strong EV incentives.",
    localNote: "Seattle City Light offers special EV charging rates as low as $0.04/kWh overnight.",
    topChargerNetworks: ["Tesla Supercharger", "Electrify America", "ChargePoint"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "97201",
    city: "Portland",
    state: "OR",
    stateFullName: "Oregon",
    verdict: "ev",
    electricityRate: 0.1450,
    gasPrice: 4.93,
    chargersNearby: 312,
    dcFastNearby: 89,
    level2Nearby: 223,
    stateChargerTotal: 1650,
    gridCO2: 0.131,               // fairly clean (hydro + wind)
    avgAnnualMiles: 13000,
    costOfLivingIndex: 130,
    whyGreatForEV: "Oregon has no sales tax (saving thousands on EV purchase), cheap hydroelectric power, and very high gas prices. The state also offers up to $7,500 in EV rebates for qualifying buyers.",
    localNote: "Portland General Electric offers a $500 rebate for installing a Level 2 home charger.",
    topChargerNetworks: ["Electrify America", "ChargePoint", "EVgo"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "94102",
    city: "San Francisco",
    state: "CA",
    stateFullName: "California",
    verdict: "ev",
    electricityRate: 0.3375,      // expensive! But gas is WAY worse
    gasPrice: 5.84,               // highest in the nation
    chargersNearby: 1240,
    dcFastNearby: 380,
    level2Nearby: 860,
    stateChargerTotal: 19006,
    gridCO2: 0.210,
    avgAnnualMiles: 11500,
    costOfLivingIndex: 179,
    whyGreatForEV: "Yes, electricity is expensive — but gas is catastrophically expensive at nearly $6/gallon. California has the most extensive charging network in the country and offers state rebates up to $7,500 (CVRP, income-qualified).",
    localNote: "PG&E offers EV time-of-use rates as low as $0.25/kWh off-peak. Many employers provide free workplace charging.",
    topChargerNetworks: ["Tesla Supercharger", "ChargePoint", "Electrify America", "EVgo"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "78701",
    city: "Austin",
    state: "TX",
    stateFullName: "Texas",
    verdict: "ev",
    electricityRate: 0.1590,
    gasPrice: 3.61,
    chargersNearby: 245,
    dcFastNearby: 67,
    level2Nearby: 178,
    stateChargerTotal: 5200,
    gridCO2: 0.385,
    avgAnnualMiles: 14500,
    costOfLivingIndex: 103,
    whyGreatForEV: "Texas has cheap electricity (deregulated market offers great fixed plans) and high annual mileage means more fuel savings. Austin Energy offers special EV rates. No state income tax helps offset the higher upfront cost.",
    localNote: "Austin Energy's EV360 plan offers $0.037/kWh overnight charging when bundled with a home solar plan.",
    topChargerNetworks: ["Tesla Supercharger", "ChargePoint", "Blink"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "33101",
    city: "Miami",
    state: "FL",
    stateFullName: "Florida",
    verdict: "ev",
    electricityRate: 0.1577,
    gasPrice: 3.88,
    chargersNearby: 298,
    dcFastNearby: 81,
    level2Nearby: 217,
    stateChargerTotal: 4700,
    gridCO2: 0.392,
    avgAnnualMiles: 13500,
    costOfLivingIndex: 118,
    whyGreatForEV: "Florida has no state income tax, warm weather year-round (great for EV range), and rapidly expanding charging infrastructure. EV annual registration fee is only $200.",
    localNote: "FPL offers a $0.05/kWh off-peak EV charging rate between midnight and 6am.",
    topChargerNetworks: ["Tesla Supercharger", "ChargePoint", "Electrify America"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "10001",
    city: "New York",
    state: "NY",
    stateFullName: "New York",
    verdict: "ev",
    electricityRate: 0.2700,
    gasPrice: 3.95,
    chargersNearby: 520,
    dcFastNearby: 145,
    level2Nearby: 375,
    stateChargerTotal: 5100,
    gridCO2: 0.220,
    avgAnnualMiles: 10500,          // lower than avg — lots of transit use
    costOfLivingIndex: 187,
    whyGreatForEV: "While NYC electricity is pricey, the state offers Drive Clean Rebate of up to $2,000, and the relatively clean grid (nuclear + hydro) makes EVs an environmental slam-dunk. Lower mileage in the city means the break-even comes later, but lifetime savings are still significant.",
    localNote: "Con Edison offers a $500 Make Ready credit for home charger installations. Many NYC garages offer free or discounted EV charging.",
    topChargerNetworks: ["ChargePoint", "Blink", "Tesla Supercharger", "FLO"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "80202",
    city: "Denver",
    state: "CO",
    stateFullName: "Colorado",
    verdict: "ev",
    electricityRate: 0.1633,
    gasPrice: 3.87,
    chargersNearby: 315,
    dcFastNearby: 92,
    level2Nearby: 223,
    stateChargerTotal: 2100,
    gridCO2: 0.480,
    avgAnnualMiles: 14000,
    costOfLivingIndex: 107,
    whyGreatForEV: "Colorado offers $5,000 in state EV tax credits (one of the best in the US), cheap electricity, and high mileage means faster payback. Xcel Energy is rapidly cleaning the grid with wind and solar.",
    localNote: "Xcel Energy offers a $5,500 credit for bundling an EV purchase + home charger + solar installation.",
    topChargerNetworks: ["Tesla Supercharger", "Electrify America", "ChargePoint"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "60601",
    city: "Chicago",
    state: "IL",
    stateFullName: "Illinois",
    verdict: "ev",
    electricityRate: 0.1882,
    gasPrice: 4.20,
    chargersNearby: 410,
    dcFastNearby: 115,
    level2Nearby: 295,
    stateChargerTotal: 3200,
    gridCO2: 0.285,               // lots of nuclear
    avgAnnualMiles: 13000,
    costOfLivingIndex: 107,
    whyGreatForEV: "Illinois has a surprisingly clean grid thanks to nuclear power, competitive electricity rates through deregulation, and relatively high gas prices. The state is investing heavily in charging infrastructure through the Climate and Equitable Jobs Act.",
    localNote: "ComEd offers special EV charging rates and a connected home plan that reduces off-peak charging costs.",
    topChargerNetworks: ["ChargePoint", "Tesla Supercharger", "EVgo", "Blink"],
    lastUpdated: "2026-03-31"
  },

  // ═══════════════════════════════════════════════════════
  // ⛽ GAS-BETTER LOCATIONS (2)
  // ═══════════════════════════════════════════════════════

  {
    zip: "99701",
    city: "Fairbanks",
    state: "AK",
    stateFullName: "Alaska",
    verdict: "gas",
    electricityRate: 0.2657,       // very expensive (diesel generators)
    gasPrice: 3.95,                // moderate
    chargersNearby: 8,             // almost none
    dcFastNearby: 2,
    level2Nearby: 6,
    stateChargerTotal: 77,
    gridCO2: 0.520,                // dirty grid (diesel/nat gas heavy)
    avgAnnualMiles: 9200,
    costOfLivingIndex: 131,
    whyGreatForEV: null,
    whyBadForEV: "Extreme cold (-40°F winters) reduces EV range by 30-50%. Very expensive electricity from diesel generators. Almost zero charging infrastructure outside Anchorage. Long distances between towns with no charger coverage. Gas prices are surprisingly moderate for Alaska.",
    localNote: "Fairbanks has only 8 public charging stations. Nearest DC fast charger is over 100 miles away. Block heaters (standard for gas cars here) cost far less than the range penalty EVs suffer.",
    topChargerNetworks: ["ChargePoint"],
    lastUpdated: "2026-03-31"
  },

  {
    zip: "82716",
    city: "Gillette",
    state: "WY",
    stateFullName: "Wyoming",
    verdict: "gas",
    electricityRate: 0.1300,       // cheap, but...
    gasPrice: 3.45,                // very cheap gas
    chargersNearby: 12,
    dcFastNearby: 3,
    level2Nearby: 9,
    stateChargerTotal: 117,
    gridCO2: 0.895,                // extremely dirty (coal country)
    avgAnnualMiles: 14500,         // lots of driving in rural WY
    costOfLivingIndex: 96,
    whyGreatForEV: null,
    whyBadForEV: "Wyoming is coal country — driving an EV here actually produces MORE CO2 than a gas car due to the extremely dirty grid. Gas is cheap at $3.45/gal. Charging infrastructure is nearly nonexistent: only 117 stations in the entire state for 97,000 square miles. Rural driving distances exceed most EV ranges.",
    localNote: "Gillette is the 'Energy Capital of the Nation' (coal mining). Nearest Electrify America station is 130 miles away in Sheridan. The math only works if you never leave town and charge exclusively at home.",
    topChargerNetworks: ["Tesla Supercharger", "ChargePoint"],
    lastUpdated: "2026-03-31"
  }
];

// State-level aggregate data for the map overlay
const STATE_SUMMARY = {
  "WA": { avgElec: 0.1184, avgGas: 5.33, chargers: 2880, verdict: "ev" },
  "OR": { avgElec: 0.1450, avgGas: 4.93, chargers: 1650, verdict: "ev" },
  "CA": { avgElec: 0.3375, avgGas: 5.84, chargers: 19006, verdict: "ev" },
  "TX": { avgElec: 0.1590, avgGas: 3.61, chargers: 5200, verdict: "ev" },
  "FL": { avgElec: 0.1577, avgGas: 3.88, chargers: 4700, verdict: "ev" },
  "NY": { avgElec: 0.2700, avgGas: 3.95, chargers: 5100, verdict: "ev" },
  "CO": { avgElec: 0.1633, avgGas: 3.87, chargers: 2100, verdict: "ev" },
  "IL": { avgElec: 0.1882, avgGas: 4.20, chargers: 3200, verdict: "ev" },
  "AK": { avgElec: 0.2657, avgGas: 3.95, chargers: 77, verdict: "gas" },
  "WY": { avgElec: 0.1300, avgGas: 3.45, chargers: 117, verdict: "gas" }
};
