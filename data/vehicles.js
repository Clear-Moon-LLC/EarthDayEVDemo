/**
 * EarthDay EV Calculator — Vehicle Database
 * 
 * Organized by category — each matchup button filters the dropdowns.
 * 
 * Data Sources:
 *   - MSRP: Edmunds / Car and Driver (March 2026)
 *   - Fuel economy: FuelEconomy.gov EPA ratings
 *   - Tank sizes: FuelEconomy.gov / manufacturer specs
 *   - Maintenance: DOE EERE estimates
 */

const VEHICLES = {

  // ═══════════════════════════════════════════════════════
  // ELECTRIC VEHICLES
  // ═══════════════════════════════════════════════════════
  ev: [
    {
      id: "tesla-model-3",
      make: "Tesla",
      model: "Model 3",
      year: 2026,
      trim: "Standard RWD",
      msrp: 38630,
      type: "ev",
      kwhPer100Mi: 24,
      rangeMiles: 321,
      mpge: 140,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 10.2,
      batterySizeKwh: 60,
      driveType: "RWD",
      bodyStyle: "Sedan",
      seating: 5,
      cargoFtCu: 23,
      categories: ["sedans", "premium"],
      sourceUrl: "https://www.edmunds.com/tesla/model-3/"
    },
    {
      id: "tesla-model-y",
      make: "Tesla",
      model: "Model Y",
      year: 2026,
      trim: "Long Range AWD",
      msrp: 45990,
      type: "ev",
      kwhPer100Mi: 27,
      rangeMiles: 310,
      mpge: 124,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 11.8,
      batterySizeKwh: 75,
      driveType: "AWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 68,
      categories: ["suvs", "premium"],
      sourceUrl: "https://www.edmunds.com/tesla/model-y/"
    },
    {
      id: "chevy-equinox-ev",
      make: "Chevrolet",
      model: "Equinox EV",
      year: 2026,
      trim: "1LT FWD",
      msrp: 34995,
      type: "ev",
      kwhPer100Mi: 30,
      rangeMiles: 319,
      mpge: 108,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 11.5,
      batterySizeKwh: 85,
      driveType: "FWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 57,
      categories: ["suvs", "budget"],
      sourceUrl: "https://www.chevrolet.com/electric/equinox-ev"
    },
    {
      id: "ford-f150-lightning",
      make: "Ford",
      model: "F-150 Lightning",
      year: 2026,
      trim: "STX Standard Range",
      msrp: 61600,
      type: "ev",
      kwhPer100Mi: 48,
      rangeMiles: 240,
      mpge: 70,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 15.8,
      batterySizeKwh: 98,
      driveType: "AWD",
      bodyStyle: "Truck",
      seating: 5,
      cargoFtCu: 65,
      categories: ["trucks"],
      sourceUrl: "https://www.ford.com/trucks/f150/f150-lightning/"
    },
    {
      id: "nissan-leaf",
      make: "Nissan",
      model: "LEAF",
      year: 2025,
      trim: "S Plus",
      msrp: 29280,
      type: "ev",
      kwhPer100Mi: 30,
      rangeMiles: 212,
      mpge: 108,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 8.5,
      batterySizeKwh: 62,
      driveType: "FWD",
      bodyStyle: "Hatchback",
      seating: 5,
      cargoFtCu: 24,
      categories: ["sedans", "budget"],
      sourceUrl: "https://www.nissanusa.com/vehicles/electric-cars/leaf.html"
    },
    {
      id: "hyundai-ioniq-5",
      make: "Hyundai",
      model: "IONIQ 5",
      year: 2026,
      trim: "SE Standard Range RWD",
      msrp: 43800,
      type: "ev",
      kwhPer100Mi: 27,
      rangeMiles: 303,
      mpge: 125,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 11.0,
      batterySizeKwh: 63,
      driveType: "RWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 59,
      categories: ["suvs", "premium"],
      sourceUrl: "https://www.hyundaiusa.com/us/en/vehicles/ioniq-5"
    },
    {
      id: "chevy-blazer-ev",
      make: "Chevrolet",
      model: "Blazer EV",
      year: 2026,
      trim: "2LT FWD",
      msrp: 50195,
      type: "ev",
      kwhPer100Mi: 29,
      rangeMiles: 324,
      mpge: 116,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 12.0,
      batterySizeKwh: 102,
      driveType: "FWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 59,
      categories: ["suvs", "premium"],
      sourceUrl: "https://www.chevrolet.com/electric/blazer-ev"
    },
    {
      id: "chevy-silverado-ev",
      make: "Chevrolet",
      model: "Silverado EV",
      year: 2026,
      trim: "Work Truck",
      msrp: 57595,
      type: "ev",
      kwhPer100Mi: 48,
      rangeMiles: 393,
      mpge: 67,
      co2TailpipeGMi: 0,
      co2ManufacturingTons: 16.5,
      batterySizeKwh: 205,
      driveType: "AWD",
      bodyStyle: "Truck",
      seating: 5,
      cargoFtCu: 60,
      categories: ["trucks"],
      sourceUrl: "https://www.chevrolet.com/electric/silverado-ev"
    }
  ],

  // ═══════════════════════════════════════════════════════
  // GAS / HYBRID VEHICLES (with tank sizes for miles/tank)
  // ═══════════════════════════════════════════════════════
  gas: [
    {
      id: "toyota-camry",
      make: "Toyota",
      model: "Camry Hybrid",
      year: 2026,
      trim: "LE FWD",
      msrp: 29000,
      type: "hybrid",
      mpg: 51,
      tankGallons: 13.1,
      co2TailpipeGMi: 174,
      co2ManufacturingTons: 6.1,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "Sedan",
      seating: 5,
      cargoFtCu: 14,
      categories: ["sedans"],
      sourceUrl: "https://www.toyota.com/camry"
    },
    {
      id: "honda-civic",
      make: "Honda",
      model: "Civic",
      year: 2026,
      trim: "LX",
      msrp: 24950,
      type: "gas",
      mpg: 33,
      tankGallons: 12.4,
      co2TailpipeGMi: 269,
      co2ManufacturingTons: 5.8,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "Sedan",
      seating: 5,
      cargoFtCu: 15,
      categories: ["sedans", "budget"],
      sourceUrl: "https://www.honda.com/civic"
    },
    {
      id: "honda-crv",
      make: "Honda",
      model: "CR-V",
      year: 2026,
      trim: "EX FWD",
      msrp: 33400,
      type: "gas",
      mpg: 32,
      tankGallons: 14.0,
      co2TailpipeGMi: 278,
      co2ManufacturingTons: 7.2,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 76,
      categories: ["suvs"],
      sourceUrl: "https://www.honda.com/crv"
    },
    {
      id: "toyota-rav4",
      make: "Toyota",
      model: "RAV4",
      year: 2026,
      trim: "LE FWD",
      msrp: 31380,
      type: "gas",
      mpg: 30,
      tankGallons: 14.5,
      co2TailpipeGMi: 296,
      co2ManufacturingTons: 7.0,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 37,
      categories: ["suvs"],
      sourceUrl: "https://www.toyota.com/rav4"
    },
    {
      id: "hyundai-tucson",
      make: "Hyundai",
      model: "Tucson",
      year: 2026,
      trim: "SE FWD",
      msrp: 31550,
      type: "gas",
      mpg: 29,
      tankGallons: 14.3,
      co2TailpipeGMi: 307,
      co2ManufacturingTons: 7.0,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 41,
      categories: ["suvs"],
      sourceUrl: "https://www.hyundaiusa.com/us/en/vehicles/tucson"
    },
    {
      id: "ford-f150",
      make: "Ford",
      model: "F-150",
      year: 2026,
      trim: "STX 4x4",
      msrp: 43515,
      type: "gas",
      mpg: 23,
      tankGallons: 26.0,
      co2TailpipeGMi: 386,
      co2ManufacturingTons: 8.0,
      fuelType: "Regular",
      driveType: "4WD",
      bodyStyle: "Truck",
      seating: 5,
      cargoFtCu: 65,
      categories: ["trucks"],
      sourceUrl: "https://www.ford.com/trucks/f-150/"
    },
    {
      id: "chevy-silverado",
      make: "Chevrolet",
      model: "Silverado 1500",
      year: 2026,
      trim: "WT 4WD",
      msrp: 40500,
      type: "gas",
      mpg: 23,
      tankGallons: 24.0,
      co2TailpipeGMi: 386,
      co2ManufacturingTons: 8.2,
      fuelType: "Regular",
      driveType: "4WD",
      bodyStyle: "Truck",
      seating: 5,
      cargoFtCu: 62,
      categories: ["trucks"],
      sourceUrl: "https://www.chevrolet.com/trucks/silverado"
    },
    {
      id: "ram-1500",
      make: "Ram",
      model: "1500",
      year: 2026,
      trim: "Tradesman 4x4",
      msrp: 42055,
      type: "gas",
      mpg: 22,
      tankGallons: 26.0,
      co2TailpipeGMi: 404,
      co2ManufacturingTons: 8.5,
      fuelType: "Regular",
      driveType: "4WD",
      bodyStyle: "Truck",
      seating: 5,
      cargoFtCu: 61,
      categories: ["trucks"],
      sourceUrl: "https://www.ramtrucks.com/ram-1500.html"
    },
    {
      id: "nissan-sentra",
      make: "Nissan",
      model: "Sentra",
      year: 2025,
      trim: "SV",
      msrp: 23020,
      type: "gas",
      mpg: 33,
      tankGallons: 12.4,
      co2TailpipeGMi: 269,
      co2ManufacturingTons: 5.5,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "Sedan",
      seating: 5,
      cargoFtCu: 15,
      categories: ["sedans", "budget"],
      sourceUrl: "https://www.nissanusa.com/vehicles/cars/sentra.html"
    },
    {
      id: "toyota-corolla",
      make: "Toyota",
      model: "Corolla",
      year: 2026,
      trim: "LE",
      msrp: 23500,
      type: "gas",
      mpg: 35,
      tankGallons: 13.2,
      co2TailpipeGMi: 254,
      co2ManufacturingTons: 5.4,
      fuelType: "Regular",
      driveType: "FWD",
      bodyStyle: "Sedan",
      seating: 5,
      cargoFtCu: 13,
      categories: ["sedans", "budget"],
      sourceUrl: "https://www.toyota.com/corolla"
    },
    {
      id: "bmw-x3",
      make: "BMW",
      model: "X3",
      year: 2026,
      trim: "sDrive30",
      msrp: 49600,
      type: "gas",
      mpg: 28,
      tankGallons: 15.6,
      co2TailpipeGMi: 317,
      co2ManufacturingTons: 8.0,
      fuelType: "Premium",
      driveType: "RWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 29,
      categories: ["premium"],
      sourceUrl: "https://www.bmwusa.com/vehicles/x-models/x3.html"
    },
    {
      id: "audi-q5",
      make: "Audi",
      model: "Q5",
      year: 2026,
      trim: "Premium",
      msrp: 46800,
      type: "gas",
      mpg: 27,
      tankGallons: 16.9,
      co2TailpipeGMi: 329,
      co2ManufacturingTons: 8.2,
      fuelType: "Premium",
      driveType: "AWD",
      bodyStyle: "SUV",
      seating: 5,
      cargoFtCu: 26,
      categories: ["premium"],
      sourceUrl: "https://www.audiusa.com/us/web/en/models/q5/q5.html"
    }
  ],

  // ═══════════════════════════════════════════════════════
  // CATEGORIES — each button filters both dropdowns
  // First EV + first Gas are auto-selected as defaults
  // ═══════════════════════════════════════════════════════
  categories: [
    {
      id: "sedans",
      name: "Sedans",
      icon: "🚗",
      description: "Compact and mid-size cars",
      defaultEV: "tesla-model-3",
      defaultGas: "nissan-sentra"
    },
    {
      id: "suvs",
      name: "SUVs & Crossovers",
      icon: "🚙",
      description: "Family haulers and crossover utilities",
      defaultEV: "chevy-equinox-ev",
      defaultGas: "honda-crv"
    },
    {
      id: "trucks",
      name: "Trucks",
      icon: "🛻",
      description: "Full-size pickup trucks",
      defaultEV: "ford-f150-lightning",
      defaultGas: "ford-f150"
    },
    {
      id: "budget",
      name: "Budget-Friendly",
      icon: "💰",
      description: "Best value under $35K",
      defaultEV: "nissan-leaf",
      defaultGas: "nissan-sentra"
    },
    {
      id: "premium",
      name: "Premium",
      icon: "✨",
      description: "Luxury and performance",
      defaultEV: "tesla-model-y",
      defaultGas: "bmw-x3"
    }
  ]
};

// Maintenance costs per mile (DOE EERE estimates)
const MAINTENANCE_COSTS = {
  ev: 0.06,   // $/mile — no oil changes, brake regen extends pad life
  gas: 0.10,  // $/mile — oil changes, brake pads, transmission service
  hybrid: 0.08
};

// Inflation rate applied to fuel and maintenance annually
const ANNUAL_INFLATION_RATE = 0.02;

// CO2 per gallon of gasoline (EPA standard)
const CO2_PER_GALLON_KG = 8.887;

// Average EV manufacturing CO2 premium over gas car (tons)
const EV_MANUFACTURING_CO2_PREMIUM_TONS = 4.0;
