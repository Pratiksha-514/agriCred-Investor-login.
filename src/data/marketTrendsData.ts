
// Mock data for price trends
export const priceTrends = [
  { date: "Dec", tur: 6100, wheat: 2200, soybean: 4200, cotton: 5800, msp_tur: 6850 },
  { date: "Jan", tur: 6300, wheat: 2250, soybean: 4300, cotton: 5900, msp_tur: 6850 },
  { date: "Feb", tur: 6200, wheat: 2300, soybean: 4150, cotton: 6000, msp_tur: 6850 },
  { date: "Mar", tur: 6400, wheat: 2280, soybean: 4250, cotton: 5950, msp_tur: 6850 },
  { date: "Apr", tur: 6250, wheat: 2350, soybean: 4350, cotton: 6100, msp_tur: 6850 },
  { date: "May", tur: 6100, wheat: 2400, soybean: 4400, cotton: 6050, msp_tur: 6850 }
];

// Mock seasonal trends data
export const seasonalTrends = [
  { month: "Jun", tur: 5900, wheat: 2450, soybean: 4100 },
  { month: "Jul", tur: 5850, wheat: 2500, soybean: 4050 },
  { month: "Aug", tur: 5800, wheat: 2550, soybean: 4000 },
  { month: "Sep", tur: 5750, wheat: 2600, soybean: 3950 },
  { month: "Oct", tur: 5900, wheat: 2650, soybean: 4000 },
  { month: "Nov", tur: 6050, wheat: 2600, soybean: 4100 },
  { month: "Dec", tur: 6150, wheat: 2550, soybean: 4200 },
  { month: "Jan", tur: 6300, wheat: 2500, soybean: 4300 },
  { month: "Feb", tur: 6200, wheat: 2450, soybean: 4200 },
  { month: "Mar", tur: 6350, wheat: 2400, soybean: 4250 },
  { month: "Apr", tur: 6250, wheat: 2350, soybean: 4300 },
  { month: "May", tur: 6100, wheat: 2300, soybean: 4350 }
];

// Quarterly data
export const quarterlyPriceTrends = [
  { date: "Q1", tur: 6250, wheat: 2250, soybean: 4200, cotton: 5900, msp_tur: 6850 },
  { date: "Q2", tur: 6300, wheat: 2350, soybean: 4300, cotton: 6000, msp_tur: 6850 },
  { date: "Q3", tur: 6150, wheat: 2400, soybean: 4250, cotton: 6050, msp_tur: 6850 },
  { date: "Q4", tur: 6200, wheat: 2350, soybean: 4300, cotton: 5950, msp_tur: 6850 }
];

// Annual data
export const yearlyPriceTrends = [
  { date: "2021", tur: 5800, wheat: 2000, soybean: 3900, cotton: 5500, msp_tur: 6300 },
  { date: "2022", tur: 6000, wheat: 2100, soybean: 4050, cotton: 5650, msp_tur: 6550 },
  { date: "2023", tur: 6100, wheat: 2200, soybean: 4150, cotton: 5800, msp_tur: 6700 },
  { date: "2024", tur: 6200, wheat: 2300, soybean: 4250, cotton: 5950, msp_tur: 6850 },
  { date: "2025", tur: 6300, wheat: 2350, soybean: 4350, cotton: 6050, msp_tur: 6850 }
];

// 5-Year data
export const fiveYearPriceTrends = [
  { date: "2021", tur: 5800, wheat: 2000, soybean: 3900, cotton: 5500, msp_tur: 6300 },
  { date: "2022", tur: 6000, wheat: 2100, soybean: 4050, cotton: 5650, msp_tur: 6550 },
  { date: "2023", tur: 6100, wheat: 2200, soybean: 4150, cotton: 5800, msp_tur: 6700 },
  { date: "2024", tur: 6200, wheat: 2300, soybean: 4250, cotton: 5950, msp_tur: 6850 },
  { date: "2025", tur: 6300, wheat: 2350, soybean: 4350, cotton: 6050, msp_tur: 6850 }
];

// Time frame options for the dropdown
export const timeFrameOptions = [
  { label: "Monthly", value: "monthly" },
  { label: "Quarterly", value: "quarterly" },
  { label: "6 Months", value: "sixMonths" },
  { label: "1 Year", value: "oneYear" },
  { label: "5 Years", value: "fiveYears" }
];

// Function to get data based on selected time frame
export const getTimeFrameData = (timeFrame: string) => {
  switch (timeFrame) {
    case "monthly":
      return priceTrends;
    case "quarterly":
      return quarterlyPriceTrends;
    case "sixMonths":
      return priceTrends;
    case "oneYear":
      return yearlyPriceTrends;
    case "fiveYears":
      return fiveYearPriceTrends;
    default:
      return priceTrends;
  }
};

// Function to get seasonal data based on selected time frame
export const getSeasonalData = (timeFrame: string) => {
  // For simplicity, we're using the same seasonal data for all time frames
  return seasonalTrends;
};

// Mock market news
export const marketNews = [
  {
    title: "Government Announces MSP Increase for Rabi Crops",
    date: "3 May 2025",
    summary: "The government has announced a 5-7% increase in the Minimum Support Price (MSP) for rabi crops, including wheat and mustard.",
    impact: "positive",
    categories: ["policy", "wheat", "mustard"]
  },
  {
    title: "Delayed Monsoon Could Affect Kharif Sowing",
    date: "2 May 2025",
    summary: "The meteorological department has predicted a delayed onset of monsoon by 1-2 weeks, which could affect kharif crop sowing.",
    impact: "negative",
    categories: ["weather", "tur", "soybean"]
  },
  {
    title: "Export Ban on Pulses Lifted",
    date: "30 Apr 2025",
    summary: "The government has lifted the export ban on pulses, which could lead to increased export demand and higher prices.",
    impact: "positive",
    categories: ["policy", "tur", "pulses"]
  },
  {
    title: "Global Cotton Prices Under Pressure",
    date: "28 Apr 2025",
    summary: "Global cotton prices are under pressure due to increased production in the US and Brazil, which could affect Indian cotton prices.",
    impact: "negative",
    categories: ["international", "cotton"]
  }
];

// Mock reports data
export const recentReports = [
  {
    id: "report-001",
    title: "Quarterly Pulses Market Outlook Report",
    date: "May 5, 2025",
    type: "pdf",
    fileSize: "3.2 MB",
    category: "Pulses",
    description: "Analysis of current trends and future outlook for pulses market with focus on Tur, Moong, and Urad"
  },
  {
    id: "report-002",
    title: "Wheat Production and Price Forecast 2025-26",
    date: "April 28, 2025",
    type: "pdf",
    fileSize: "4.1 MB",
    category: "Cereals",
    description: "Comprehensive report on wheat production estimates and price projections for the upcoming marketing year"
  },
  {
    id: "report-003",
    title: "Oilseeds Market Analysis",
    date: "April 15, 2025",
    type: "pdf",
    fileSize: "2.8 MB",
    category: "Oilseeds",
    description: "Detailed analysis of soybean, mustard and groundnut markets with international trade implications"
  }
];

// Crop outlook data
export const cropOutlook = [
  { crop: "Tur (Arhar)", production: "4.3 million tonnes", change: "-5%", priceOutlook: "Stable to Bullish", keyFactor: "Lower production and steady demand" },
  { crop: "Wheat", production: "112 million tonnes", change: "+2%", priceOutlook: "Stable to Bullish", keyFactor: "Higher export demand and adequate domestic supply" },
  { crop: "Soybean", production: "12.8 million tonnes", change: "+4%", priceOutlook: "Neutral to Bearish", keyFactor: "Increased production and global supply pressures" },
  { crop: "Cotton", production: "34.2 million bales", change: "-2%", priceOutlook: "Neutral", keyFactor: "Reduced acreage offset by lower global demand" },
  { crop: "Rice", production: "132 million tonnes", change: "+1%", priceOutlook: "Stable", keyFactor: "Normal monsoon and steady export demand" }
];

// Commodities comparison data
export const commoditiesComparisonData = [
  { month: "Jan", wheat: 2200, rice: 3600, maize: 1900, cotton: 5800 },
  { month: "Feb", wheat: 2250, rice: 3650, maize: 1950, cotton: 5850 },
  { month: "Mar", wheat: 2300, rice: 3700, maize: 2000, cotton: 5900 },
  { month: "Apr", wheat: 2350, rice: 3750, maize: 2050, cotton: 5950 },
  { month: "May", wheat: 2400, rice: 3800, maize: 2100, cotton: 6000 },
  { month: "Jun", wheat: 2450, rice: 3850, maize: 2150, cotton: 6050 }
];

// Price alerts data
export const priceAlerts = [
  { id: 1, commodity: "Tur (Arhar)", type: "Price Rise", threshold: "₹6,500/qtl", currentPrice: "₹6,120/qtl", status: "Active" },
  { id: 2, commodity: "Wheat", type: "Price Drop", threshold: "₹2,300/qtl", currentPrice: "₹2,400/qtl", status: "Active" },
  { id: 3, commodity: "Soybean", type: "Price Rise", threshold: "₹4,500/qtl", currentPrice: "₹4,350/qtl", status: "Active" },
  { id: 4, commodity: "Cotton", type: "Price Drop", threshold: "₹5,900/qtl", currentPrice: "₹6,050/qtl", status: "Triggered", date: "May 1, 2025" },
  { id: 5, commodity: "Rice", type: "Price Rise", threshold: "₹3,900/qtl", currentPrice: "₹3,800/qtl", status: "Active" }
];

// Market filters data
export const filteredCommodities = [
  { commodity: "Tur (Arhar)", category: "Pulses", price: 6120, location: "Mumbai", lastUpdated: "May 10, 2025" },
  { commodity: "Wheat", category: "Cereals", price: 2400, location: "Delhi", lastUpdated: "May 10, 2025" },
  { commodity: "Soybean", category: "Oilseeds", price: 4350, location: "Indore", lastUpdated: "May 9, 2025" },
  { commodity: "Cotton", category: "Fibers", price: 6050, location: "Ahmedabad", lastUpdated: "May 8, 2025" },
  { commodity: "Rice", category: "Cereals", price: 3800, location: "Kolkata", lastUpdated: "May 10, 2025" },
  { commodity: "Maize", category: "Cereals", price: 2100, location: "Bangalore", lastUpdated: "May 9, 2025" },
  { commodity: "Chana", category: "Pulses", price: 5200, location: "Jaipur", lastUpdated: "May 8, 2025" },
  { commodity: "Mustard", category: "Oilseeds", price: 5800, location: "Alwar", lastUpdated: "May 9, 2025" }
];

// Market locations
export const marketLocations = [
  "All Locations", "Mumbai", "Delhi", "Indore", "Ahmedabad", "Kolkata", "Bangalore", "Jaipur", "Alwar"
];

// Commodity categories
export const commodityCategories = [
  "All Categories", "Pulses", "Cereals", "Oilseeds", "Fibers", "Spices"
];
