import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from "@/components/ui/chart";
import { 
  BarChart, Bar, 
  LineChart, Line, 
  AreaChart, Area,
  XAxis, YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { FileText, Briefcase } from "lucide-react";
import CommodityInfo from "./CommodityInfo";

const investmentData = [
  { name: "15 Days", yield: 3.2 },
  { name: "30 Days", yield: 6.8 },
  { name: "45 Days", yield: 10.42 },
  { name: "60 Days", yield: 14.1 },
  { name: "90 Days", yield: 21.5 },
];

const repaymentData = [
  { month: "Dec", delay: 0 },
  { month: "Jan", delay: 0 },
  { month: "Feb", delay: 2 },
  { month: "Mar", delay: 4 },
  { month: "Apr", delay: 1 },
  { month: "May", delay: 0 },
];

const buyerReliabilityData = [
  { month: "Dec", reliability: 100 },
  { month: "Jan", reliability: 100 },
  { month: "Feb", reliability: 95 },
  { month: "Mar", reliability: 90 },
  { month: "Apr", reliability: 92 },
  { month: "May", reliability: 94 },
];

const priceData = [
  { month: "Dec", market: 5800, msp: 6850, future: 6000 },
  { month: "Jan", market: 5950, msp: 6850, future: 6100 },
  { month: "Feb", market: 6100, msp: 6850, future: 6200 },
  { month: "Mar", market: 6250, msp: 6850, future: 6150 },
  { month: "Apr", market: 6120, msp: 6850, future: 6050 },
  { month: "May", market: 5980, msp: 6850, future: 5900 },
];

const macroData = [
  { month: "Dec", inflation: 6.2, repo: 6.5 },
  { month: "Jan", inflation: 6.4, repo: 6.5 },
  { month: "Feb", inflation: 6.5, repo: 6.5 },
  { month: "Mar", inflation: 6.7, repo: 6.5 },
  { month: "Apr", inflation: 6.8, repo: 6.5 },
];

const historicalDeals = [
  { id: "AG-ID-0421", date: "Feb 2025", amount: "₹2.00L", repayment: "Paid", delay: "On Time" },
  { id: "AG-ID-0367", date: "Jan 2025", amount: "₹3.00L", repayment: "Paid", delay: "4 Days" },
  { id: "AG-ID-0290", date: "Nov 2024", amount: "₹4.80L", repayment: "Paid", delay: "7 Days 🔴" },
];

const alerts = [
  { type: "Buyer Delay Spike", severity: "Medium", date: "27 Apr 2025", description: "2x longer delays reported" },
  { type: "NDVI Deviation (Latur)", severity: "Low", date: "25 Apr 2025", description: "0.14 anomaly detected" },
  { type: "Price Band Instability", severity: "High", date: "24 Apr 2025", description: "Forecast vs actual deviation >8%" },
];

export default function DealTabs() {
  const dealData = {
    summary: {
      dealId: "AGRI-ID-4832",
      invoiceValue: "₹3,20,000",
      commodity: "Tur (Arhar)",
      tenure: "45 Days",
      dueDate: "18 June 2025",
      discountingRate: "11.25% p.a.",
      entityRiskScore: 47,
      priceRisk: "medium-high" as const,
      warningFlags: 2,
    },
    trader: {
      name: "Shakti Agro Commodities",
      location: "Nanded, Maharashtra",
      since: "2019",
      verified: true,
      legalType: "Proprietorship",
      contactPerson: "Rajesh Bansode",
      totalLoans: "₹1.94 Cr",
      defaultRate: "2.3%",
      averageDelay: "3.2 Days",
      riskScore: 47,
      creditTier: "Tier 3 (Moderate)",
      invoicesFunded: 36,
      activeDeals: 2,
    },
    mill: {
      name: "Bharat Dal Mill Pvt Ltd",
      location: "Jalna, Maharashtra",
      verifiedStatus: "Grade A",
      entityType: "Pvt Ltd (CIN verified)",
      mandateAgreement: true,
      operationalSince: "2014",
      tradedVolume: "₹8.2 Cr",
      linkedTraders: 12,
      lastPayments: {
        early: 2,
        onTime: 2,
        delayed: 1,
      },
      avgDelayTrend: "4.5 Days",
      delayIncrease: "18%",
    },
    commodity: {
      name: "Tur (Arhar)",
      description: "Used in pulses production. Highly monsoon-dependent.",
      lastPrice: "₹6,250/quintal",
      msp: "₹6,850/quintal",
      expectedArrival: "June–July",
      areaSown: "+12.5% YoY",
      priceVolatility: {
        value: 0.61,
        level: "high" as const,
      },
      mandis: ["Latur", "Akola", "Gulbarga"],
      priceSimulation: {
        low: {
          probability: "20%",
          price: "below ₹5,800",
        },
        medium: {
          probability: "65%",
          price: "₹5,800–₹6,200",
        },
        high: {
          probability: "15%",
          price: "above ₹6,200",
        },
      },
      insight: "Price compression likely due to early harvest and oversupply.",
    },
    warningSignals: [
      {
        type: "📉 Price Drop Risk",
        triggered: true,
        details: "-11% projected",
      },
      {
        type: "🏭 Mill Payment Delay",
        triggered: true,
        details: "Avg delay ⬆️ 4.5 days",
      },
      {
        type: "📊 Trader Score Drop",
        triggered: true,
        details: "Dropped from 51 to 47",
      },
      {
        type: "🛰️ Satellite Crop Stress",
        triggered: false,
        details: "Crop NDVI normal",
      },
      {
        type: "☁️ Weather Alerts (District)",
        triggered: false,
        details: "Slight rainfall deficit",
      },
      {
        type: "📉 Harvest Oversupply Risk",
        triggered: true,
        details: "Acreage expanded 12.5%",
      },
    ],
    historicalDeals: [
      {
        dealId: "AGRI-4021",
        amount: "₹2,00,000",
        repayment: "On Time",
        delay: "—",
        riskTier: "Tier 2",
      },
      {
        dealId: "AGRI-4121",
        amount: "₹3,80,000",
        repayment: "Completed",
        delay: "3 days",
        riskTier: "Tier 3",
      },
      {
        dealId: "AGRI-4223",
        amount: "₹4,10,000",
        repayment: "Completed",
        delay: "6 days",
        riskTier: "Tier 4",
        isHighRisk: true,
      },
    ],
    commodityTrends: [
      {
        season: "Rabi 2023",
        priceTrend: "Stable",
        delaySpike: "↓ -3%",
        volumeSpike: "Normal",
      },
      {
        season: "Kharif 2023",
        priceTrend: "Volatile",
        delaySpike: "↑ +6%",
        volumeSpike: "High",
      },
      {
        season: "Rabi 2024",
        priceTrend: "Compressed",
        delaySpike: "↔ Stable",
        volumeSpike: "Moderate",
      },
    ],
    investorActionables: {
      aiRecommendation: "High volatility zone. Suitable for experienced investors diversifying across commodities. Monitor closely.",
      diversificationSuggestion: "Add Wheat or Mustard deals from stable zones to hedge price risk.",
    },
  };
  return (
    <Tabs defaultValue="investment" className="w-full">
      <TabsList className="grid grid-cols-4 md:grid-cols-5 mb-4">
        <TabsTrigger value="investment">Investment</TabsTrigger>
        {/* <TabsTrigger value="entities">Entities</TabsTrigger> */}
        <TabsTrigger value="commodity">Commodity</TabsTrigger>
        <TabsTrigger value="macro">Macro</TabsTrigger>
        <TabsTrigger value="risk">Risk Engine</TabsTrigger>
        <TabsTrigger value="alerts">Add On Details</TabsTrigger>
        
      </TabsList>
      
      <TabsContent value="investment" className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card >
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Deal Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Deal Status:</span>
                  <Badge className="bg-green-100 text-green-800">Open for Investment</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Tenure:</span>
                  <span className="text-sm font-medium">45 Days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Effective IRR:</span>
                  <span className="text-sm font-medium">10.42%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Min Investment:</span>
                  <span className="text-sm font-medium">₹10,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Close Date:</span>
                  <span className="text-sm font-medium">10 May 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Turn Over:</span>
                  <span className="text-sm font-medium">25-100 crore</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Profitability:</span>
                  <span className="text-sm font-medium">Positive operating Profit</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Solvency:</span>
                  <span className="text-sm font-medium">Optimum Levarage</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Market Condition:</span>
                  <span className="text-sm font-medium">Modearate Growth</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Post Credit Histoty:</span>
                  <span className="text-sm font-medium">Invoices Verified by Enterprise</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Engagement with Enterprise:</span>
                  <span className="text-sm font-medium">12-36 months</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">YTM Projection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={investmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="yield"
                      stroke="#16a34a"
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Expected Returns Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={investmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="yield" name="Yield %" fill="#16a34a">
                    {investmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? "#16a34a" : "#94d3a2"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      {/* <TabsContent value="entities" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Trader - Shakti Agro Commodities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className="bg-blue-100 text-blue-800">KYC Verified</Badge>
              <Badge className="bg-green-100 text-green-800">GST Active</Badge>
              <Badge className="bg-blue-100 text-blue-800">PAN & Aadhaar Linked</Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Overview</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Avg Monthly Invoice:</span>
                    <span className="text-sm">₹9.5L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Historical Deals:</span>
                    <span className="text-sm">38</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Onboarded:</span>
                    <span className="text-sm">Mar 2023</span>
                  </div>
                </div>
              </div>
              <div className="col-span-2">
                <h3 className="text-sm font-medium mb-2">Repayment Timeline</h3>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={repaymentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="delay" name="Delay (Days)" fill="#f59e0b" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Buyer - Bharat Dal Mill Pvt. Ltd.</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className="bg-blue-100 text-blue-800">Established 2011</Badge>
              <Badge className="bg-green-100 text-green-800">CIN & FSSAI Verified</Badge>
              <Badge className="bg-blue-100 text-blue-800">eNAM Verified</Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Overview</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Linked Traders:</span>
                    <span className="text-sm">16</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Avg Invoice Size:</span>
                    <span className="text-sm">₹3.4L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Payment Reliability:</span>
                    <span className="text-sm">92.3% on time</span>
                  </div>
                </div>
              </div>
              <div className="col-span-2">
                <h3 className="text-sm font-medium mb-2">Payment Reliability</h3>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={buyerReliabilityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="reliability" name="Reliability %" stroke="#3b82f6" fill="#93c5fd" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent> */}
      
      <TabsContent value="commodity" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Tur (Arhar Dal) - Commodity Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {/* <div>
                <h3 className="text-sm font-medium mb-3">Market Parameters</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Mandis Avg Price:</span>
                    <span className="text-sm">₹6,120 / qtl (Last 30D)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">MSP:</span>
                    <span className="text-sm">₹6,850 / qtl</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Price Forecast Band:</span>
                    <span className="text-sm">₹5,800 – ₹6,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Supply Volatility:</span>
                    <span className="text-sm">↑ Acreage, ↓ Yield</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Weather Risk:</span>
                    <span className="text-sm">Slight (NDVI anomaly @ 0.14)</span>
                  </div>
                </div>
              </div> */}
                <CommodityInfo {...dealData.commodity} />
              
            
            
                <div className="mt-6">
                  <h3 className="text-sm font-medium mb-3">Price Trends</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={priceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis domain={[5500, 7000]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="market" name="Market Price" stroke="#16a34a" />
                        <Line type="monotone" dataKey="msp" name="MSP" stroke="#dc2626" strokeDasharray="5 5" />
                        <Line type="monotone" dataKey="future" name="NCDEX Futures" stroke="#2563eb" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="space-y-2 ">
                    <h3 className="text-sm font-medium mb-2">Key Insights</h3>
                    <div className="p-2 bg-blue-50 border border-blue-100 rounded-md text-sm text-blue-800">
                      "Arhar procurement sees surge in Bihar, dip in Maharashtra"
                    </div>
                    <div className="p-2 bg-amber-50 border border-amber-100 rounded-md text-sm text-amber-800">
                      "Open market sales have dropped 11% MoM"
                    </div>
                    <div className="p-2 bg-green-50 border border-green-100 rounded-md text-sm text-green-800">
                      "eNAM transactions up 7.6% — likely upward price pressure"
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="macro" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Macroeconomic & Market Indicators</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Indicator</TableHead>
                  <TableHead>Current Value</TableHead>
                  <TableHead>MoM Trend</TableHead>
                  <TableHead>Impact</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>CPI Agri Inflation</TableCell>
                  <TableCell>6.8%</TableCell>
                  <TableCell className="text-orange-500">🔺 +0.4%</TableCell>
                  <TableCell>
                    <span className="inline-block w-3 h-3 rounded-full bg-yellow-400 mr-1.5"></span> Mild Price Pressure
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Repo Rate</TableCell>
                  <TableCell>6.50%</TableCell>
                  <TableCell>↔ Stable</TableCell>
                  <TableCell>
                    <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-1.5"></span> Stable Lending Rate
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>MSP Revision for Pulses</TableCell>
                  <TableCell>+₹200/qtl expected</TableCell>
                  <TableCell className="text-orange-500">🟠 Expected in June</TableCell>
                  <TableCell>
                    <span className="inline-block w-3 h-3 rounded-full bg-orange-500 mr-1.5"></span> Speculative Spike
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Monsoon Forecast (IMD)</TableCell>
                  <TableCell>Normal</TableCell>
                  <TableCell className="text-blue-500">🔵</TableCell>
                  <TableCell>
                    <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-1.5"></span> Good Sowing Outlook
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>INR vs USD</TableCell>
                  <TableCell>₹83.1</TableCell>
                  <TableCell className="text-green-500">↘ Strengthening</TableCell>
                  <TableCell>
                    <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-1.5"></span> Lower Import Cost
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
            
            <div className="mt-6">
              <h3 className="text-sm font-medium mb-3">CPI vs Repo Rate</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={macroData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="inflation" name="Inflation %" stroke="#ef4444" />
                    <Line type="monotone" dataKey="repo" name="Repo Rate" stroke="#3b82f6" strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-md">
              <h3 className="text-sm font-medium mb-2 text-amber-800">🧠 Analyst Note</h3>
              <p className="text-sm text-amber-700">
                "Stable inflation and repo rate suggest low macro drag; however, localized mandi shocks could affect short-term pricing for Tur."
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="risk" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>AgriCred Credit Risk Engine (A-CRE) - 950</CardTitle>
            <p className="text-sm text-gray-500">
              AgriCred's proprietary credit engine uses 50+ data points from trader, buyer, commodity, and macro factors.
            </p>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Score / Grade</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Trader Health</TableCell>
                  <TableCell>62 / 100</TableCell>
                  <TableCell>Moderate, 2 late repayments last Q</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Buyer Strength</TableCell>
                  <TableCell>74 / 100</TableCell>
                  <TableCell>Strong, no defaults in 12M</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Commodity Risk</TableCell>
                  <TableCell>58 / 100</TableCell>
                  <TableCell>High volatility (Arhar)</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Geo/Climate Risk</TableCell>
                  <TableCell>77 / 100</TableCell>
                  <TableCell>Minor NDVI deviation</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Macroeconomic Risk</TableCell>
                  <TableCell>81 / 100</TableCell>
                  <TableCell>Stable outlook</TableCell>
                </TableRow>
                <TableRow className="bg-amber-50">
                  <TableCell className="font-medium">Total Composite Score</TableCell>
                  <TableCell className="font-medium">68 / 100 (B3)</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      🟠 Moderate Risk
                    </span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
            
            <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-md">
              <h3 className="text-sm font-medium mb-2 text-blue-800">Risk Assessment</h3>
              <p className="text-sm text-blue-700">
                This deal's risk score of 68/100 (B3) places it in the moderate risk category. The score is primarily affected by commodity price volatility and slight trader repayment delays, but is offset by strong buyer fundamentals and stable macroeconomic conditions.
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="alerts" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Add On Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Alert</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Date Triggered</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alerts.map((alert, index) => (
                  <TableRow key={index} className={
                    alert.severity === "High" ? "bg-red-50" :
                    alert.severity === "Medium" ? "bg-amber-50" : "bg-green-50"
                  }>
                    <TableCell>{alert.type}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        alert.severity === "High" ? "bg-red-100 text-red-800" :
                        alert.severity === "Medium" ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"
                      }`}>
                        {alert.severity === "High" ? "🔴 " : alert.severity === "Medium" ? "⚠️ " : "🟢 "}
                        {alert.severity}
                      </span>
                    </TableCell>
                    <TableCell>{alert.date}</TableCell>
                    <TableCell>{alert.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-md">
              <h3 className="text-sm font-medium mb-2 text-amber-800">🧠 Smart Advisory</h3>
              <p className="text-sm text-amber-700">
                "Hold cautious exposure. Consider auto-rollover hedge if linked deals cross 5 in this geography."
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      
     
      
      
      {/* <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-md">
        <h3 className="text-sm font-medium mb-2">🧠 Summary Insight</h3>
        <p className="text-sm text-gray-700 mb-4">
          "This deal falls within your preferred IRR and tenure window. While commodity price risk is elevated, buyer strength offsets repayment concerns. Portfolio exposure in Tur is currently 5.2% — within safe limits."
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="bg-white border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-md text-sm flex items-center">
            <FileText className="mr-2 h-4 w-4" /> Export PDF Summary
          </button>
          <button className="bg-agricred-green hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm flex items-center">
            <Briefcase className="mr-2 h-4 w-4" /> Proceed to Invest
          </button>
        </div>
      </div> */}
    </Tabs>
  );
}
