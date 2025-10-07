
// import { useState, useEffect } from "react";
// import { useParams, Link } from "react-router-dom";
// import { PageLayout } from "@/components/layout/PageLayout";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { ArrowLeft, Download, FileText, Star, Check, Share2, ArrowUpRight } from "lucide-react";
// import { toast } from "sonner";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// import HistoricalRecords from "@/components/explore/HistoricalRecords";
// import InvestorActionables from "@/components/explore/InvestorActionables";
// import { MillInfo, TraderInfo } from "@/components/explore/EntityInfo";
// import CommodityInfo from "@/components/explore/CommodityInfo";
// import WarningSignals from "@/components/explore/WarningSignals";
// import DealTabs from "@/components/explore/DealTabs";
// import {
//   BarChart as RechartsBarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   AreaChart,
//   Area,
//   Cell
// } from "recharts";
// import {
//   BarChart,
//   LineChart as LineChartIcon,
//   MapPin,

// } from "lucide-react";

// const DealDetail = () => {
//   const { dealId } = useParams();
//   const [investmentAmount, setInvestmentAmount] = useState(70000);


//   const [showWhyInvest, setShowWhyInvest] = useState(false);
//   const [showFAQs, setShowFAQs] = useState(false);
//   const [showRisks, setShowRisks] = useState(false);
//   const [addedToWatchlist, setAddedToWatchlist] = useState(false);

//   // Demo deal data

//   const dealData = {
//     id: dealId || "INV-9482",
//     name: "Shree Agro Mills",
//     rating: "AAA",
//     type: "Invoice Discounting",
//     investors: 8,
//     progress: 75,
//     invested: "₹4,00,000",
//     remaining: "₹50,000 ",
//     totalInvestment: "₹4,50,000",
//     billsAgainst: "₹4,65,000",
//     billsDue: "4 months",
//     overview: "ABC Mill is a leading textile manufacturing company with over 20 years of operational history. The company specializes in cotton processing and yarn production.",
//     krishiScore: 950,
//     maxCreditLine: "₹2,10,000",
//     industry: "Textile Manufacturing",
//     yearsInOperation: "20+ years",
//     annualRevenue: "₹5 Cr+",
//     cashFlow: 75,
//     totalDebt: "₹5.4 Cr",
//     repaymentStrength: 84,
//     financialYear: "2023-24",
//     revenueGrowth: "2.4%",
//     revenue: "13.3 Cr",
//     profitsAfterTax: "2.1 Cr",
//     companyDebt: "4.8 Cr",
//     totalRepaidDeals: 400,
//     earlyRepayment: 312,
//     delayedRepayments: 34,

//     financialFigures: [
//       { item: "Revenue", audited23: "3.45 Cr", audited22: "2.52 Cr", change: "8%" },
//       { item: "Equity", audited23: "1.6 Cr", audited22: "80.65 Lakhs", change: "4%" },
//       { item: "EBITDA", audited23: "36.8 Lakhs", audited22: "21.8 Lakhs", change: "6%" },
//       { item: "Debt", audited23: "20 Lakhs", audited22: "40 Lakhs", change: "-50%" }
//     ],
//     trader: {
//       name: "Shakti Agro Commodities",
//       location: "Nanded, Maharashtra",
//       since: "2019",
//       verified: true,
//       legalType: "Proprietorship",
//       contactPerson: "Rajesh Bansode",
//       totalLoans: "₹1.94 Cr",
//       defaultRate: "2.3%",
//       averageDelay: "3.2 Days",
//       riskScore: 47,
//       creditTier: "Tier 3 (Moderate)",
//       invoicesFunded: 36,
//       activeDeals: 2,
//     },
//     mill: {
//       name: "Bharat Dal Mill Pvt Ltd",
//       location: "Jalna, Maharashtra",
//       verifiedStatus: "Grade A",
//       entityType: "Pvt Ltd (CIN verified)",
//       mandateAgreement: true,
//       operationalSince: "2014",
//       tradedVolume: "₹8.2 Cr",
//       linkedTraders: 12,
//       lastPayments: {
//         early: 2,
//         onTime: 2,
//         delayed: 1,
//       },
//       avgDelayTrend: "4.5 Days",
//       delayIncrease: "18%",
//     },
//     commodity: {
//       name: "Tur (Arhar)",
//       description: "Used in pulses production. Highly monsoon-dependent.",
//       lastPrice: "₹6,250/quintal",
//       msp: "₹6,850/quintal",
//       expectedArrival: "June–July",
//       areaSown: "+12.5% YoY",
//       priceVolatility: {
//         value: 0.61,
//         level: "high" as const,
//       },
//       mandis: ["Latur", "Akola", "Gulbarga"],
//       priceSimulation: {
//         low: {
//           probability: "20%",
//           price: "below ₹5,800",
//         },
//         medium: {
//           probability: "65%",
//           price: "₹5,800–₹6,200",
//         },
//         high: {
//           probability: "15%",
//           price: "above ₹6,200",
//         },
//       },
//       insight: "Price compression likely due to early harvest and oversupply.",
//     },
//     warningSignals: [
//       {
//         type: "📉 Price Drop Risk",
//         triggered: true,
//         details: "-11% projected",
//       },
//       {
//         type: "🏭 Mill Payment Delay",
//         triggered: true,
//         details: "Avg delay ⬆️ 4.5 days",
//       },
//       {
//         type: "📊 Trader Score Drop",
//         triggered: true,
//         details: "Dropped from 51 to 47",
//       },
//       {
//         type: "🛰️ Satellite Crop Stress",
//         triggered: false,
//         details: "Crop NDVI normal",
//       },
//       {
//         type: "☁️ Weather Alerts (District)",
//         triggered: false,
//         details: "Slight rainfall deficit",
//       },
//       {
//         type: "📉 Harvest Oversupply Risk",
//         triggered: true,
//         details: "Acreage expanded 12.5%",
//       },
//     ],
//     historicalDeals: [
//       {
//         dealId: "AGRI-4021",
//         amount: "₹2,00,000",
//         repayment: "On Time",
//         delay: "—",
//         riskTier: "Tier 2",
//       },
//       {
//         dealId: "AGRI-4121",
//         amount: "₹3,80,000",
//         repayment: "Completed",
//         delay: "3 days",
//         riskTier: "Tier 3",
//       },
//       {
//         dealId: "AGRI-4223",
//         amount: "₹4,10,000",
//         repayment: "Completed",
//         delay: "6 days",
//         riskTier: "Tier 4",
//         isHighRisk: true,
//       },
//     ],
//     commodityTrends: [
//       {
//         season: "Rabi 2023",
//         priceTrend: "Stable",
//         delaySpike: "↓ -3%",
//         volumeSpike: "Normal",
//       },
//       {
//         season: "Kharif 2023",
//         priceTrend: "Volatile",
//         delaySpike: "↑ +6%",
//         volumeSpike: "High",
//       },
//       {
//         season: "Rabi 2024",
//         priceTrend: "Compressed",
//         delaySpike: "↔ Stable",
//         volumeSpike: "Moderate",
//       },
//     ],
//     investorActionables: {
//       aiRecommendation: "High volatility zone. Suitable for experienced investors diversifying across commodities. Monitor closely.",
//       diversificationSuggestion: "Add Wheat or Mustard deals from stable zones to hedge price risk.",
//     },
//   };


//   // Calculate expected returns based on investment amount
//   const expectedReturns = Math.round(investmentAmount * 0.12);
//   const totalIncome = investmentAmount + expectedReturns;
//   const [activeTab, setActiveTab] = useState("enterprise");
//   // const [activeEnterpriseTab, setActiveEnterpriseTab] = useState("aboutEnterprise");
//   const [activeEnterpriseTab, setActiveEnterpriseTab] = useState("aboutEnterprise");
//   const [financialView, setFinancialView] = useState("revenue");
//   const handleInvestmentSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setInvestmentAmount(parseInt(e.target.value));
//   };

//   const toggleWatchlist = () => {
//     setAddedToWatchlist(!addedToWatchlist);
//     toast.success(
//       addedToWatchlist
//         ? "Removed from watchlist"
//         : "Added to watchlist",
//       {
//         description: addedToWatchlist
//           ? "This deal has been removed from your watchlist"
//           : "This deal has been added to your watchlist"
//       }
//     );
//   };
//   const priceData = [
//     { month: "Dec", market: 5800, msp: 6850, future: 6000 },
//     { month: "Jan", market: 5950, msp: 6850, future: 6100 },
//     { month: "Feb", market: 6100, msp: 6850, future: 6200 },
//     { month: "Mar", market: 6250, msp: 6850, future: 6150 },
//     { month: "Apr", market: 6120, msp: 6850, future: 6050 },
//     { month: "May", market: 5980, msp: 6850, future: 5900 },
//   ];

//   const enterpriseData = {
//     name: "Retailez Private Limited",
//     description: "RetailEz Private Limited was incorporated with the object to carry on the business of manufacturing and trading garments, home and kitchen appliances, electronics and accessories, sport and fitness, health & household fashion and lifestyle product and accessories",
//     businessSector: "FAST MOVING CONSUMER GOODS",
//     location: "Mumbai, Maharashtra",
//     repaymentStats: {
//       totalRepaidDeals: 22,
//       earlyRepayment: 22,
//       delayRepayments: 0,
//       delays: {
//         "1to5": 0,
//         "6to10": 0,
//         "over10": 0
//       }
//     },
//     financialData: {
//       items: ["Revenue", "Equity", "EBITDA", "Debt", "Leverage", "Current Ratio"],
//       data2023: ["₹ 15.87 Cr", "₹ 89.83 Lacs", "₹ 45.77 Lacs", "₹ 1.20 Cr", "0.26", "2.07"],
//       data2022: ["₹ 16.46 Cr", "₹ 98.71 Lacs", "₹ 43.99 Lacs", "₹ 1.98 Cr", "2", "0.83"],
//       change: ["-3.59 %", "-9 %", "4.04 %", "39.15 %", "-87 %", "149.4 %"]
//     }
//   };
//   const financingData = {
//     months: ["09-2022", "10-2022", "12-2022", "01-2023", "02-2023", "03-2023", "04-2023", "05-2023", "06-2023", "07-2023", "08-2023", "09-2023"],
//     funded: [10, 5, 40, 35, 45, 70, 55, 70, 90, 95, 65, 110],
//     received: [0, 0, 0, 10, 45, 30, 45, 65, 40, 65, 90, 105]
//   };
//   const financialData = {
//     years: ["2021", "2022", "2023"],
//     revenue: [22, 16, 16],
//     ebitda: [0.2, 1, 1.2],
//     pat: [0.1, 0.6, 0.8],
//     margins: [0.01, 0.03, 0.03]
//   };
//   const leverageData = {
//     years: ["2021", "2022", "2023"],
//     equity: [75, 100, 95],
//     debt: [150, 190, 130],
//     leverage: [2, 1.9, 1.4]
//   };

//   const liquidityData = {
//     years: ["2021", "2022", "2023"],
//     cash: [40, 45, 35],
//     payables: [125, 150, 175],
//     receivables: [20, 48, 45],
//     currentRatio: [0.9, 1.0, 1.8]
//   };

//   const vendorData = {
//     enterprises: [
//       { name: "Etrade Marketing Private Limited", totalDeals: 77, earlyRepay: 72, delayRepay: 5, delays: { "1to5": 5, "6to10": 0, "over10": 0 } },
//       { name: "Retailez Private Limited", totalDeals: 19, earlyRepay: 19, delayRepay: 0, delays: { "1to5": 0, "6to10": 0, "over10": 0 } },
//       { name: "Cocoblu Retail Limited", totalDeals: 177, earlyRepay: 163, delayRepay: 14, delays: { "1to5": 11, "6to10": 3, "over10": 0 } }
//     ],
//     entityInfo: {
//       name: "Shakti Agro Commodities",
//       location: "Nanded, Maharashtra",
//       since: "2019",
//       verified: true,
//       profile: {
//         legalType: "Proprietorship",
//         contactPerson: "Rajesh Bansode",
//         totalLoans: "₹1.94 Cr",
//         defaultRate: "2.3%",
//         averageDelay: "3.2 Days"
//       },
//       metrics: {
//         riskScore: "47/100",
//         creditTier: "Tier 3 (Moderate)",
//         invoicesFunded: 36,
//         activeDeals: 2
//       }
//     }
//   };
//   const handleInvest = () => {
//     toast.success("Investment request submitted", {
//       description: "Our team will process your request shortly"
//     });
//   };

//   return (
//     <PageLayout>
//       <div className="mb-6">
//         <Link to="/explore" className="flex items-center text-primary hover:text-primary/80 mb-4">
//           <ArrowLeft className="h-4 w-4 mr-1" />
//           <span className="text-sm">Back to Dashboard</span>
//         </Link>

//         <div className="container max-w-6xl mx-auto">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {/* Main Content */}
//             <div className="md:col-span-2 bg-white rounded-lg shadow-sm border p-6">
//               <div className="flex flex-wrap gap-2  justify-between ">
//                 <h2 className="text-2xl font-bold ">{dealData.name} Details</h2>
//                 <div className="flex flex-wrap gap-2">
//                   <Button className=" mb-4" ><Share2 className="h-4 w-4" />Share</Button>

//                   <Button className=" mb-4" > <Download className="h-4 w-4" />Download</Button>
//                 </div>
//               </div>

//               <div className="flex flex-wrap gap-2 mb-3">
//                 <Badge variant="outline" className="font-medium">Rating: {dealData.rating}</Badge>
//                 <Badge variant="outline" className="font-medium">Type: {dealData.type}</Badge>
//               </div>
//               <div className="flex flex-wrap  justify-between justify-center items-center">
//                 <p className="font-medium mb-2"><strong>{dealData.investors} investors</strong></p>
//                 <Button className="mb-2" onClick={handleInvest}>Invest Now</Button>
//               </div>


//               {/* Progress Bar */}
//               <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2 overflow-hidden">
//                 <div className="bg-primary h-full" style={{ width: `${dealData.progress}%` }}></div>
//               </div>
//               <div className="flex justify-between text-sm mb-5">
//                 <span>{dealData.invested} invested</span>
//                 <span>{dealData.remaining} remaining</span>
//               </div>

//               {/* Info Boxes */}
//               <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
//                 <div className="bg-gray-50 p-4 rounded-md text-center">
//                   <p className="text-sm text-muted-foreground">Expected Gross Yield</p>
//                   <h3 className="text-lg font-bold">13%</h3>
//                 </div>
//                 <div className="bg-gray-50 p-4 rounded-md text-center">
//                   <p className="text-sm text-muted-foreground">Expected Net Yield</p>
//                   <h3 className="text-lg font-bold">11.8%</h3>
//                 </div>
//                 <div className="bg-gray-50 p-4 rounded-md text-center">
//                   <p className="text-sm text-muted-foreground">Total Investment</p>
//                   <h3 className="text-lg font-bold">{dealData.totalInvestment}</h3>
//                 </div>
//                 <div className="bg-gray-50 p-4 rounded-md text-center">
//                   <p className="text-sm text-muted-foreground">Bills Against Investment</p>
//                   <h3 className="text-lg font-bold">{dealData.billsAgainst}</h3>
//                 </div>
//                 <div className="bg-gray-50 p-4 rounded-md text-center">

//                   <p className="text-sm text-muted-foreground pt-2">Tenure</p>
//                   <h3 className="text-lg font-bold">15 Days</h3>
//                 </div>
//               </div>

//               {/* Company Overview */}
//               <div className="mb-6">
//                 <h3 className="text-lg font-bold mb-3">Company Overview</h3>
//                 {/* <p className="mb-4">{dealData.overview}</p> */}

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
//                   <div>
//                     <h4 className="font-medium mb-2">Krushi Score <span className="text-primary text-xl ml-2">{dealData.krishiScore}</span></h4>
//                     <div className="flex w-full h-8 rounded-md overflow-hidden">
//                       <div className="bg-red-500 flex-1"></div>
//                       <div className="bg-orange-500 flex-1"></div>
//                       <div className="bg-yellow-500 flex-1"></div>
//                       <div className="bg-green-600 flex-1"></div>
//                     </div>
//                   </div>

//                   <div>
//                     <h4 className="font-medium mb-2">Maximum Credit Line: <span className="text-lg ml-2">{dealData.maxCreditLine}</span></h4>
//                     <div className="relative w-full h-5 bg-gray-200 rounded-md overflow-hidden">
//                       <div className="absolute left-0 top-0 h-full bg-gray-800 w-4/5"></div>
//                     </div>
//                   </div>
//                 </div>

//                 <table className="w-full border-collapse border border-gray-300">
//                   <tbody>
//                     <tr>
//                       <td className="border border-gray-300 p-2">Industry</td>
//                       <td className="border border-gray-300 p-2"></td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-300 p-2">Years in Operation</td>
//                       <td className="border border-gray-300 p-2">{dealData.yearsInOperation}</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-300 p-2">Annual Revenue</td>
//                       <td className="border border-gray-300 p-2">{dealData.annualRevenue}</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>

//               {/* Additional Financial Metrics */}
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white rounded-lg shadow-md p-4 mb-6">
//                 <div className="text-center">
//                   <h5 className="text-sm font-medium">Cash Flow</h5>
//                   <div className="w-full bg-gray-200 rounded-full h-2 my-2">
//                     <div className="bg-primary h-full rounded-full" style={{ width: `${dealData.cashFlow}%` }}></div>
//                   </div>
//                   <span className="text-sm">{dealData.cashFlow}</span>
//                 </div>

//                 <div className="text-center">
//                   <h5 className="text-sm font-medium">Current Total Debt</h5>
//                   <p className="font-bold">{dealData.totalDebt}</p>
//                 </div>

//                 <div className="text-center">
//                   <h5 className="text-sm font-medium">Repayment Strength</h5>
//                   <div className="w-full bg-gray-200 rounded-full h-2 my-2">
//                     <div className="bg-primary h-full rounded-full" style={{ width: `${dealData.repaymentStrength}%` }}></div>
//                   </div>
//                   <span className="text-sm">{dealData.repaymentStrength}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Sidebar - Investment Calculator */}
//             <div className="bg-white rounded-lg shadow-sm border p-6 h-fit sticky top-6">
//               <h3 className="font-bold mb-4">Investment Calculator</h3>

//               <div className="mb-4">
//                 <label htmlFor="investment-slider" className="block text-sm mb-2">Investment Amount</label>
//                 <input
//                   type="range"
//                   id="investment-slider"
//                   min="50000"
//                   max="1000000"
//                   step="10000"
//                   value={investmentAmount}
//                   onChange={handleInvestmentSliderChange}
//                   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
//                 />
//                 <p className="text-xl font-bold mt-2">₹{investmentAmount.toLocaleString()}</p>
//               </div>

//               <div className="bg-gray-50 p-4 rounded-md mb-4">
//                 <p className="flex justify-between mb-1">
//                   <span>Minimum investment:</span>
//                   <strong>₹50,000</strong>
//                 </p>
//                 <p className="flex justify-between mb-1">
//                   <span>Total Investment:</span>
//                   <strong>₹{investmentAmount.toLocaleString()}</strong>
//                 </p>
//                 <p className="flex justify-between mb-1">
//                   <span>Expected Returns:</span>
//                   <strong>₹{expectedReturns.toLocaleString()}</strong>
//                 </p>
//                 <p className="flex justify-between text-green-600 font-medium">
//                   <span>Total Income:</span>
//                   <strong>₹{totalIncome.toLocaleString()}</strong>
//                 </p>
//                 <p className="flex justify-between mb-1">
//                   <span>Exp.Agreecred fess:</span>
//                   <strong>₹300</strong>
//                 </p>
//               </div>

//               <Button className="w-full mb-4" onClick={handleInvest}>
//                 Invest Now
//               </Button>

//               <Button variant="outline" className="w-full mb-4" onClick={toggleWatchlist}>
//                 {addedToWatchlist ? (
//                   <>
//                     <Check className="mr-2 h-4 w-4" />
//                     Added to Watchlist
//                   </>
//                 ) : (
//                   <>
//                     <Star className="mr-2 h-4 w-4" />
//                     Add to Watchlist
//                   </>
//                 )}
//               </Button>

//               <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">

//                 <li>Returns payout on Maturity</li>

//                 <li>Returns subject to TDS</li>
//               </ul>

//               <div className="mt-6">
//                 <h4 className="font-medium mb-2">Quick Access</h4>
//                 <div className="space-y-2">
//                   <Button variant="outline" className="w-full justify-start" size="sm">
//                     <FileText className="h-4 w-4 mr-2" /> View Smart Contract
//                   </Button>
//                   <Button variant="outline" className="w-full justify-start" size="sm">
//                     <Download className="h-4 w-4 mr-2" /> Download Risk Memo
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>


//           <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-2 py-5">
//             <TabsList className="w-full grid grid-cols-2 mb-6 ">

//               <TabsTrigger value="enterprise" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Enterprise</TabsTrigger>
//               <TabsTrigger value="vendor" className="flex-1 py-3 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Vendor</TabsTrigger>
//             </TabsList>



//             <TabsContent value="enterprise" className="pt-4">
//               <Tabs value={activeEnterpriseTab} onValueChange={setActiveEnterpriseTab} className="w-full">
//                 <TabsList className="border-b border-gray-200 mb-6">
//                   <TabsTrigger value="aboutEnterprise" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     About Enterprise
//                   </TabsTrigger>
//                   <TabsTrigger value="enterprisePastPayments" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     Enterprise Past Payments
//                   </TabsTrigger>
//                   <TabsTrigger value="keyFinancialFigures" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     Key Financial Figure
//                   </TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="aboutEnterprise" className="pt-4">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">


//                       {/* Part 3 referred portion from 4th image */}
//                       <div className="mt-8">
//                         <h3 className="text-lg font-semibold mb-3">Mill (Buyer): Shree Agro Mill Pvt Ltd</h3>
//                         <p className="flex items-center text-gray-600 mb-4">
//                           <MapPin className="h-4 w-4 mr-2 text-gray-500" />
//                           Jalna, Maharashtra | Verified Buyer (Grade A)
//                         </p>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                           <div>
//                             <h4 className="text-sm font-medium mb-3">Mill Profile</h4>
//                             <div className="space-y-2">
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">Registered Entity</p>
//                                 <p className="text-sm">Pvt Ltd (CIN verified)</p>
//                               </div>
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">Verified Mandate Agreement</p>
//                                 <p className="text-sm flex items-center">
//                                   <Check className="h-4 w-4 text-green-500 mr-1" /> Yes
//                                 </p>
//                               </div>
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">Operational Since</p>
//                                 <p className="text-sm">2009</p>
//                               </div>
//                             </div>
//                           </div>

//                           <div>
//                             <h4 className="text-sm font-medium mb-3">Mill Transaction Insights</h4>
//                             <div className="space-y-2">
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">Total Traded Volume</p>
//                                 <p className="text-sm">₹8.2 Cr</p>
//                               </div>
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">No. of Traders Linked</p>
//                                 <p className="text-sm">12</p>
//                               </div>
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">Last 5 Payments</p>
//                                 <p className="text-sm">2 Early, 2 On Time, 1 Delayed</p>
//                               </div>
//                               <div className="grid grid-cols-2">
//                                 <p className="text-sm text-gray-500">Avg Delay Trend</p>
//                                 <div className="flex items-center">
//                                   <span className="text-sm text-red-500 mr-1">↗</span>
//                                   <span className="text-sm">4.5 Days</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>

//                         <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
//                           <p className="text-sm flex items-center text-amber-800">
//                             <span className="text-amber-500 mr-2">⚠️</span>
//                             Mill Warning Signal: Increase in delayed payments by 18% this quarter.
//                           </p>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>

//                 <TabsContent value="enterprisePastPayments" className="pt-4">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader>
//                             <TableRow className="bg-gray-50">
//                               <TableHead className="text-left">Enterprises</TableHead>
//                               <TableHead className="text-center">Total Repaid Deals</TableHead>
//                               <TableHead className="text-center">Early Repayment</TableHead>
//                               <TableHead className="text-center">Delay Repayments</TableHead>
//                               <TableHead className="text-center" colSpan={3}>Delay Repayments Days</TableHead>
//                             </TableRow>
//                             <TableRow className="bg-gray-50">
//                               <TableHead></TableHead>
//                               <TableHead></TableHead>
//                               <TableHead></TableHead>
//                               <TableHead></TableHead>
//                               <TableHead className="text-center">1 to 5 Days</TableHead>
//                               <TableHead className="text-center">6 to 10 Days</TableHead>
//                               <TableHead className="text-center">{">"} 10 Days</TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             <TableRow>
//                               <TableCell className="font-medium">{enterpriseData.name}</TableCell>
//                               <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.totalRepaidDeals}</TableCell>
//                               <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.earlyRepayment}</TableCell>
//                               <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delayRepayments}</TableCell>
//                               <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delays["1to5"]}</TableCell>
//                               <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delays["6to10"]}</TableCell>
//                               <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delays["over10"]}</TableCell>
//                             </TableRow>
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>

//                 <TabsContent value="keyFinancialFigures" className="pt-4">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader>
//                             <TableRow>
//                               <TableHead>Items</TableHead>
//                               <TableHead>2023 (Audited)</TableHead>
//                               <TableHead>2022 (Audited)</TableHead>
//                               <TableHead>Change %</TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {enterpriseData.financialData.items.map((item, index) => (
//                               <TableRow key={index}>
//                                 <TableCell className="font-medium">{item}</TableCell>
//                                 <TableCell>{enterpriseData.financialData.data2023[index]}</TableCell>
//                                 <TableCell>{enterpriseData.financialData.data2022[index]}</TableCell>
//                                 <TableCell className={enterpriseData.financialData.change[index].includes('-') ? 'text-red-500' : 'text-green-500'}>
//                                   {enterpriseData.financialData.change[index]}
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>
//               </Tabs>
//             </TabsContent>

//             <TabsContent value="vendor" className="pt-4">
//               <Tabs defaultValue="aboutVendor" className="w-full">
//                 <TabsList className="border-b border-gray-200 mb-6">
//                   <TabsTrigger value="aboutVendor" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     About Vendor
//                   </TabsTrigger>
//                   <TabsTrigger value="vendorPastPayments" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     Vendor Past Payments
//                   </TabsTrigger>
//                   <TabsTrigger value="financingHistory" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     KredX Financing History
//                   </TabsTrigger>
//                   <TabsTrigger value="financialEvaluation" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
//                     Financial Evaluation
//                   </TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="aboutVendor">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">
//                       {/* Part 1 referred portion from 5th image */}
//                       <h3 className="text-lg font-semibold mb-3">Enterprise (Trader): {vendorData.entityInfo.name}</h3>
//                       <p className="flex items-center text-gray-600 mb-6">
//                         <MapPin className="h-4 w-4 mr-2 text-gray-500" />
//                         {vendorData.entityInfo.location} | Trader since {vendorData.entityInfo.since} | GST & PAN Verified
//                       </p>

//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div>
//                           <h4 className="text-sm font-medium mb-3">Entity Profile</h4>
//                           <div className="space-y-2">
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Legal Type</p>
//                               <p className="text-sm">{vendorData.entityInfo.profile.legalType}</p>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Contact Person</p>
//                               <p className="text-sm">{vendorData.entityInfo.profile.contactPerson}</p>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Total Loans Availed</p>
//                               <p className="text-sm">{vendorData.entityInfo.profile.totalLoans}</p>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Default Rate</p>
//                               <p className="text-sm">{vendorData.entityInfo.profile.defaultRate}</p>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Average Delay</p>
//                               <p className="text-sm">{vendorData.entityInfo.profile.averageDelay}</p>
//                             </div>
//                           </div>
//                         </div>

//                         <div>
//                           <h4 className="text-sm font-medium mb-3">Trader-Specific Metrics</h4>
//                           <div className="space-y-2">
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Entity Risk Score</p>
//                               <div className="flex items-center">
//                                 <div className="h-2 mr-2 w-20 bg-gray-200 rounded-full overflow-hidden">
//                                   <div className="h-full bg-orange-500" style={{ width: '47%' }}></div>
//                                 </div>
//                                 <span className="text-sm">{vendorData.entityInfo.metrics.riskScore}</span>
//                                 <span className="ml-2 text-red-500">
//                                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                     <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
//                                     <polyline points="17 18 23 18 23 12"></polyline>
//                                   </svg>
//                                 </span>
//                               </div>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Entity Credit Tier</p>
//                               <p className="text-sm">{vendorData.entityInfo.metrics.creditTier}</p>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Invoices Funded via AgriCred</p>
//                               <p className="text-sm">{vendorData.entityInfo.metrics.invoicesFunded}</p>
//                             </div>
//                             <div className="grid grid-cols-2">
//                               <p className="text-sm text-gray-500">Active Deals Now</p>
//                               <p className="text-sm">{vendorData.entityInfo.metrics.activeDeals}</p>
//                             </div>
//                           </div>

//                           <div className="mt-6">
//                             <h4 className="text-xs font-medium mb-2">Repayment Pattern</h4>
//                             <div className="flex gap-2">
//                               <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
//                                 <div className="absolute top-0 left-0 h-full bg-green-500" style={{ width: "67%" }}></div>
//                                 <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">67% On time</span>
//                               </div>
//                               <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
//                                 <div className="absolute top-0 left-0 h-full bg-yellow-500" style={{ width: "25%" }}></div>
//                                 <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">25% &lt;5 days</span>
//                               </div>
//                               <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
//                                 <div className="absolute top-0 left-0 h-full bg-red-500" style={{ width: "8%" }}></div>
//                                 <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">8% &gt;5 days</span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>

//                 <TabsContent value="vendorPastPayments">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">
//                       <div className="overflow-x-auto">
//                         <Table>
//                           <TableHeader>
//                             <TableRow className="bg-gray-50">
//                               <TableHead className="text-left">Enterprises</TableHead>
//                               <TableHead className="text-center">Total Repaid Deals</TableHead>
//                               <TableHead className="text-center">Early Repayment</TableHead>
//                               <TableHead className="text-center">Delay Repayments</TableHead>
//                               <TableHead className="text-center" colSpan={3}>Delay Repayments Days</TableHead>
//                             </TableRow>
//                             <TableRow className="bg-gray-50">
//                               <TableHead></TableHead>
//                               <TableHead></TableHead>
//                               <TableHead></TableHead>
//                               <TableHead></TableHead>
//                               <TableHead className="text-center">1 to 5 Days</TableHead>
//                               <TableHead className="text-center">6 to 10 Days</TableHead>
//                               <TableHead className="text-center">{">"} 10 Days</TableHead>
//                             </TableRow>
//                           </TableHeader>
//                           <TableBody>
//                             {vendorData.enterprises.map((enterprise, index) => (
//                               <TableRow key={index}>
//                                 <TableCell className="font-medium">{enterprise.name}</TableCell>
//                                 <TableCell className="text-center text-blue-700 font-semibold">{enterprise.totalDeals}</TableCell>
//                                 <TableCell className="text-center text-blue-700 font-semibold">{enterprise.earlyRepay}</TableCell>
//                                 <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delayRepay}</TableCell>
//                                 <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delays["1to5"]}</TableCell>
//                                 <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delays["6to10"]}</TableCell>
//                                 <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delays["over10"]}</TableCell>
//                               </TableRow>
//                             ))}
//                           </TableBody>
//                         </Table>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>

//                 <TabsContent value="financingHistory">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">
//                       <div className="flex items-center gap-4 mb-4">
//                         <div className="flex items-center">
//                           <div className="w-3 h-3 rounded-full bg-blue-600 mr-2"></div>
//                           <span className="text-sm">Funded</span>
//                         </div>
//                         <div className="flex items-center">
//                           <div className="w-3 h-3 rounded-full bg-teal-400 mr-2"></div>
//                           <span className="text-sm">Received</span>
//                         </div>
//                         <div className="ml-2 text-sm font-medium">1.50 Cr</div>
//                       </div>

//                       <div className="h-72">
//                         <ResponsiveContainer width="100%" height="100%">
//                           <RechartsBarChart
//                             data={financingData.months.map((month, i) => ({
//                               month,
//                               funded: financingData.funded[i],
//                               received: financingData.received[i],
//                             }))}
//                             barGap={0}
//                             barSize={20}
//                           >
//                             <CartesianGrid strokeDasharray="3 3" />
//                             <XAxis dataKey="month" />
//                             <YAxis />
//                             <Tooltip />
//                             <Bar dataKey="funded" name="Funded" fill="#2563eb" />
//                             <Bar dataKey="received" name="Received" fill="#2dd4bf" />
//                           </RechartsBarChart>
//                         </ResponsiveContainer>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>

//                 <TabsContent value="financialEvaluation">
//                   <Card className="shadow-sm">
//                     <CardContent className="p-6">
//                       <div>
//                         <div className="flex space-x-4 mb-4">
//                           <Button
//                             variant="ghost"
//                             onClick={() => setFinancialView("revenue")}
//                             className={`rounded-full ${financialView === "revenue" ? "bg-teal-500 text-white hover:bg-teal-600" : "text-gray-700 hover:bg-gray-100"}`}
//                           >
//                             Revenue & Profitability
//                           </Button>
//                           <Button
//                             variant="ghost"
//                             onClick={() => setFinancialView("leverage")}
//                             className={`rounded-full ${financialView === "leverage" ? "bg-teal-500 text-white hover:bg-teal-600" : "text-gray-700 hover:bg-gray-100"}`}
//                           >
//                             Leverage
//                           </Button>
//                           <Button
//                             variant="ghost"
//                             onClick={() => setFinancialView("liquidity")}
//                             className={`rounded-full ${financialView === "liquidity" ? "bg-teal-500 text-white hover:bg-teal-600" : "text-gray-700 hover:bg-gray-100"}`}
//                           >
//                             Liquidity
//                           </Button>
//                         </div>

//                         {financialView === "revenue" && (
//                           <>
//                             <div className="flex items-center gap-4 mb-4 flex-wrap">
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-teal-400 mr-2"></div>
//                                 <span className="text-sm">PAT</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-blue-400 mr-2"></div>
//                                 <span className="text-sm">EBITDA</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-blue-700 mr-2"></div>
//                                 <span className="text-sm">Revenue</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="h-[2px] w-6 bg-green-500 mr-2"></div>
//                                 <span className="text-sm">EBITDA Margins</span>
//                               </div>
//                             </div>

//                             <div className="h-72">
//                               <ResponsiveContainer width="100%" height="100%">
//                                 <RechartsBarChart
//                                   data={financialData.years.map((year, i) => ({
//                                     year,
//                                     revenue: financialData.revenue[i],
//                                     ebitda: financialData.ebitda[i],
//                                     pat: financialData.pat[i],
//                                     margins: financialData.margins[i]
//                                   }))}
//                                   barGap={0}
//                                   barSize={40}
//                                 >
//                                   <CartesianGrid strokeDasharray="3 3" />
//                                   <XAxis dataKey="year" />
//                                   <YAxis yAxisId="left" />
//                                   <YAxis yAxisId="right" orientation="right" />
//                                   <Tooltip />
//                                   <Bar yAxisId="left" dataKey="revenue" name="Revenue" fill="#1e40af" />
//                                   <Bar yAxisId="left" dataKey="ebitda" name="EBITDA" fill="#60a5fa" />
//                                   <Bar yAxisId="left" dataKey="pat" name="PAT" fill="#2dd4bf" />
//                                   <Line yAxisId="right" type="monotone" dataKey="margins" name="Margins" stroke="#22c55e" />
//                                 </RechartsBarChart>
//                               </ResponsiveContainer>
//                             </div>
//                           </>
//                         )}

//                         {financialView === "leverage" && (
//                           <>
//                             <div className="flex items-center gap-4 mb-4 flex-wrap">
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-blue-700 mr-2"></div>
//                                 <span className="text-sm">Equity</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-teal-400 mr-2"></div>
//                                 <span className="text-sm">Debt</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="h-[2px] w-6 bg-green-500 mr-2"></div>
//                                 <span className="text-sm">Leverage</span>
//                               </div>
//                               <div className="ml-auto text-sm font-medium">2 %</div>
//                             </div>

//                             <div className="h-80">
//                               <ResponsiveContainer width="100%" height="100%">
//                                 <RechartsBarChart
//                                   data={leverageData.years.map((year, i) => ({
//                                     year,
//                                     equity: leverageData.equity[i],
//                                     debt: leverageData.debt[i],
//                                     leverage: leverageData.leverage[i]
//                                   }))}
//                                   barGap={0}
//                                   barSize={40}
//                                 >
//                                   <CartesianGrid strokeDasharray="3 3" />
//                                   <XAxis dataKey="year" />
//                                   <YAxis yAxisId="left" />
//                                   <YAxis yAxisId="right" orientation="right" />
//                                   <Tooltip />
//                                   <Bar yAxisId="left" dataKey="equity" name="Equity" fill="#1e40af" />
//                                   <Bar yAxisId="left" dataKey="debt" name="Debt" fill="#2dd4bf" />
//                                   <Line yAxisId="right" type="monotone" dataKey="leverage" name="Leverage" stroke="#22c55e" />
//                                 </RechartsBarChart>
//                               </ResponsiveContainer>
//                             </div>
//                           </>
//                         )}

//                         {financialView === "liquidity" && (
//                           <>
//                             <div className="flex items-center gap-4 mb-4 flex-wrap">
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-blue-400 mr-2"></div>
//                                 <span className="text-sm">Cash & Equivalents</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-teal-400 mr-2"></div>
//                                 <span className="text-sm">Payables</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="w-3 h-3 bg-blue-800 mr-2"></div>
//                                 <span className="text-sm">Receivables</span>
//                               </div>
//                               <div className="flex items-center">
//                                 <div className="h-[2px] w-6 bg-green-500 mr-2"></div>
//                                 <span className="text-sm">Current Ratio</span>
//                               </div>
//                               <div className="ml-auto text-sm font-medium">1.8 %</div>
//                             </div>

//                             <div className="h-80">
//                               <ResponsiveContainer width="100%" height="100%">
//                                 <RechartsBarChart
//                                   data={liquidityData.years.map((year, i) => ({
//                                     year,
//                                     cash: liquidityData.cash[i],
//                                     payables: liquidityData.payables[i],
//                                     receivables: liquidityData.receivables[i],
//                                     currentRatio: liquidityData.currentRatio[i]
//                                   }))}
//                                   barGap={0}
//                                   barSize={40}
//                                 >
//                                   <CartesianGrid strokeDasharray="3 3" />
//                                   <XAxis dataKey="year" />
//                                   <YAxis yAxisId="left" />
//                                   <YAxis yAxisId="right" orientation="right" />
//                                   <Tooltip />
//                                   <Bar yAxisId="left" dataKey="cash" name="Cash & Equivalents" fill="#60a5fa" />
//                                   <Bar yAxisId="left" dataKey="payables" name="Payables" fill="#2dd4bf" />
//                                   <Bar yAxisId="left" dataKey="receivables" name="Receivables" fill="#1e40af" />
//                                   <Line yAxisId="right" type="monotone" dataKey="currentRatio" name="Current Ratio" stroke="#22c55e" />
//                                 </RechartsBarChart>
//                               </ResponsiveContainer>
//                             </div>
//                           </>
//                         )}
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </TabsContent>
//               </Tabs>
//             </TabsContent>
//           </Tabs>

//           <DealTabs />

//           <div className="rounded-lg border bg-card text-card-foreground shadow-sm mt-5 p-2 mb-6">
//             {/* Main Content */}
//             <div className="mt-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h2 className="text-xl font-semibold flex items-center">
//                   Risk Migration Factors
//                 </h2>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 dealdetail ">
//                 <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
//                   <h1 className="text-lg font-bold my-2">Security Cheques</h1>
//                   <p>These are undated,no amount mentioned cheques by vendor,which are used in case of any delay in payment by vendor.</p>
//                 </div>
//                 <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
//                   <h1 className="text-lg font-bold my-2">Payment to vendor in AgriCred Escrow</h1>
//                   <p>In this arrangement,the enterprise agrees to send the invoice amount to the vendor's escrow account managed by AgriCred.</p>
//                 </div>
//                 <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
//                   <h1 className="text-lg font-bold my-2">Invoices Verified by Enterprise</h1>
//                   <p>Authenticity of invoices are confirmed from ERP of enterprise or via email confirmation from enterprise or any other mode of confirmation.</p>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 dealdetail mt-5 pb-5 ">
//                 <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
//                   <h1 className="text-lg font-bold my-2">Undertaking</h1>
//                   <p>Undertaking shared by the Enterprise.</p>
//                 </div>
//                 <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
//                   <h1 className="text-lg font-bold my-2">Recourse Agreement Present</h1>
//                   <p>This agreement defines that in case of default by the Enterprise (mill),the financier has full legal rights to recover the due amount from the farming entity or vendor (borrower) that has
//                     acknowledged the invoice.it includes clauses for arbitration,repayment obligations,and enterprise liability acknowledgement</p>
//                 </div>
//               </div>
//             </div>

//             {/* Sidebar - Investment Calculator */}

//           </div>




//         </div>


//       </div>




//     </PageLayout>
//   );
// };

// export default DealDetail;
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, FileText, Star, Check, Share2, ArrowUpRight, BarChart as BarChartIcon, LineChart as LineChartIcon, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import HistoricalRecords from "@/components/explore/HistoricalRecords";
import InvestorActionables from "@/components/explore/InvestorActionables";
import { MillInfo, TraderInfo } from "@/components/explore/EntityInfo";
import CommodityInfo from "@/components/explore/CommodityInfo";
import WarningSignals from "@/components/explore/WarningSignals";
import DealTabs from "@/components/explore/DealTabs";
import {
  BarChart as RechartsBarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart, // Added AreaChart
  Area, // Added Area
  Cell,
  PieChart, // Added PieChart
  Pie // Added Pie
} from "recharts";

const DealDetail = () => {
  const { dealId } = useParams();
  const [investmentAmount, setInvestmentAmount] = useState(70000);

  const [showWhyInvest, setShowWhyInvest] = useState(false);
  const [showFAQs, setShowFAQs] = useState(false);
  const [showRisks, setShowRisks] = useState(false);
  const [addedToWatchlist, setAddedToWatchlist] = useState(false);
    
  // Existing state for the top tabs
  const [activeTab, setActiveTab] = useState("enterprise");
  const [activeEnterpriseTab, setActiveEnterpriseTab] = useState("aboutEnterprise");
  const [financialView, setFinancialView] = useState("revenue");

  // NEW STATE for the bottom risk tabs
  const [activeRiskTab, setActiveRiskTab] = useState("industryRisk");
    
  // NEW STATE for nested tabs
  const [activeIndustryRiskTab, setActiveIndustryRiskTab] = useState("developmentProspects");
  const [activeCreditRiskTab, setActiveCreditRiskTab] = useState("profitability");
  const [activeCollateralTab, setActiveCollateralTab] = useState("creditGuarantee");
  const [activeWarehouseTab, setActiveWarehouseTab] = useState("informationSharing");


  // Demo deal data

  const dealData = {
    id: dealId || "INV-9482",
    name: "Shree Agro Mills",
    rating: "AAA",
    type: "Invoice Discounting",
    investors: 8,
    progress: 75,
    invested: "₹4,00,000",
    remaining: "₹50,000 ",
    totalInvestment: "₹4,50,000",
    billsAgainst: "₹4,65,000",
    billsDue: "4 months",
    overview: "ABC Mill is a leading textile manufacturing company with over 20 years of operational history. The company specializes in cotton processing and yarn production.",
    krishiScore: 950,
    maxCreditLine: "₹2,10,000",
    industry: "Textile Manufacturing",
    yearsInOperation: "20+ years",
    annualRevenue: "₹5 Cr+",
    cashFlow: 75,
    totalDebt: "₹5.4 Cr",
    repaymentStrength: 84,
    financialYear: "2023-24",
    revenueGrowth: "2.4%",
    revenue: "13.3 Cr",
    profitsAfterTax: "2.1 Cr",
    companyDebt: "4.8 Cr",
    totalRepaidDeals: 400,
    earlyRepayment: 312,
    delayedRepayments: 34,

    financialFigures: [
      { item: "Revenue", audited23: "3.45 Cr", audited22: "2.52 Cr", change: "8%" },
      { item: "Equity", audited23: "1.6 Cr", audited22: "80.65 Lakhs", change: "4%" },
      { item: "EBITDA", audited23: "36.8 Lakhs", audited22: "21.8 Lakhs", change: "6%" },
      { item: "Debt", audited23: "20 Lakhs", audited22: "40 Lakhs", change: "-50%" }
    ],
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
        level: "high",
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

  // Calculate expected returns based on investment amount
  const expectedReturns = Math.round(investmentAmount * 0.12);
  const totalIncome = investmentAmount + expectedReturns;
  const handleInvestmentSliderChange = (e) => {
    setInvestmentAmount(parseInt(e.target.value));
  };

  const toggleWatchlist = () => {
    setAddedToWatchlist(!addedToWatchlist);
    toast.success(
      addedToWatchlist
        ? "Removed from watchlist"
        : "Added to watchlist",
      {
        description: addedToWatchlist
          ? "This deal has been removed from your watchlist"
          : "This deal has been added to your watchlist"
      }
    );
  };
  const priceData = [
    { month: "Dec", market: 5800, msp: 6850, future: 6000 },
    { month: "Jan", market: 5950, msp: 6850, future: 6100 },
    { month: "Feb", market: 6100, msp: 6850, future: 6200 },
    { month: "Mar", market: 6250, msp: 6850, future: 6150 },
    { month: "Apr", market: 6120, msp: 6850, future: 6050 },
    { month: "May", market: 5980, msp: 6850, future: 5900 },
  ];

  const enterpriseData = {
    name: "Retailez Private Limited",
    description: "RetailEz Private Limited was incorporated with the object to carry on the business of manufacturing and trading garments, home and kitchen appliances, electronics and accessories, sport and fitness, health & household fashion and lifestyle product and accessories",
    businessSector: "FAST MOVING CONSUMER GOODS",
    location: "Mumbai, Maharashtra",
    repaymentStats: {
      totalRepaidDeals: 22,
      earlyRepayment: 22,
      delayRepayments: 0,
      delays: {
        "1to5": 0,
        "6to10": 0,
        "over10": 0
      }
    },
    financialData: {
      items: ["Revenue", "Equity", "EBITDA", "Debt", "Leverage", "Current Ratio"],
      data2023: ["₹ 15.87 Cr", "₹ 89.83 Lacs", "₹ 45.77 Lacs", "₹ 1.20 Cr", "0.26", "2.07"],
      data2022: ["₹ 16.46 Cr", "₹ 98.71 Lacs", "₹ 43.99 Lacs", "₹ 1.98 Cr", "2", "0.83"],
      change: ["-3.59 %", "-9 %", "4.04 %", "39.15 %", "-87 %", "149.4 %"]
    }
  };
  const financingData = {
    months: ["09-2022", "10-2022", "12-2022", "01-2023", "02-2023", "03-2023", "04-2023", "05-2023", "06-2023", "07-2023", "08-2023", "09-2023"],
    funded: [10, 5, 40, 35, 45, 70, 55, 70, 90, 95, 65, 110],
    received: [0, 0, 0, 10, 45, 30, 45, 65, 40, 65, 90, 105]
  };
  const financialData = {
    years: ["2021", "2022", "2023"],
    revenue: [22, 16, 16],
    ebitda: [0.2, 1, 1.2],
    pat: [0.1, 0.6, 0.8],
    margins: [0.01, 0.03, 0.03]
  };
  const leverageData = {
    years: ["2021", "2022", "2023"],
    equity: [75, 100, 95],
    debt: [150, 190, 130],
    leverage: [2, 1.9, 1.4]
  };

  const liquidityData = {
    years: ["2021", "2022", "2023"],
    cash: [40, 45, 35],
    payables: [125, 150, 175],
    receivables: [20, 48, 45],
    currentRatio: [0.9, 1.0, 1.8]
  };

  const vendorData = {
    enterprises: [
      { name: "Etrade Marketing Private Limited", totalDeals: 77, earlyRepay: 72, delayRepay: 5, delays: { "1to5": 5, "6to10": 0, "over10": 0 } },
      { name: "Retailez Private Limited", totalDeals: 19, earlyRepay: 19, delayRepay: 0, delays: { "1to5": 0, "6to10": 0, "over10": 0 } },
      { name: "Cocoblu Retail Limited", totalDeals: 177, earlyRepay: 163, delayRepay: 14, delays: { "1to5": 11, "6to10": 3, "over10": 0 } }
    ],
    entityInfo: {
      name: "Shakti Agro Commodities",
      location: "Nanded, Maharashtra",
      since: "2019",
      verified: true,
      profile: {
        legalType: "Proprietorship",
        contactPerson: "Rajesh Bansode",
        totalLoans: "₹1.94 Cr",
        defaultRate: "2.3%",
        averageDelay: "3.2 Days"
      },
      metrics: {
        riskScore: "47/100",
        creditTier: "Tier 3 (Moderate)",
        invoicesFunded: 36,
        activeDeals: 2
      }
    }
  };
  const handleInvest = () => {
    toast.success("Investment request submitted", {
      description: "Our team will process your request shortly"
    });
  };

  // Reusable WarningSignals component mock for new tabs 
  const WarningSignalsComponent = ({ warningSignals }) => (
    <div className="space-y-2">
      {warningSignals.map((signal, index) => (
        <div
          key={index}
          className={`flex items-center p-3 rounded-md text-sm ${
            signal.triggered
              ? 'bg-red-50 border border-red-200 text-red-800'
              : 'bg-green-50 border border-green-200 text-green-800'
          }`}
        >
          {signal.triggered ? '⚠️' : '✅'}
          <span className="font-medium ml-2">{signal.type}:</span>
          <span className="ml-1">{signal.details}</span>
        </div>
      ))}
    </div>
  );

  // --- Data for the new Recharts components (Industry Risk & Collateral Risk) ---
  const devProspectsData = [
    { Quarter: 'Q4 2024', change: 2.5 },
    { Quarter: 'Q1 2025', change: 1.8 },
    { Quarter: 'Q2 2025', change: -0.5 },
    { Quarter: 'Q3 2025', change: -2.0 }
  ];

  const volatilityData = [
    { Category: 'Current', Volatility: 12.5 },
    { Category: 'Industry Avg', Volatility: 9.0 },
    { Category: 'Low Risk', Volatility: 5.5 }
  ];

  const competitionData = [
    { Month: 'Jan', Index: 7.0 },
    { Month: 'Feb', Index: 7.5 },
    { Month: 'Mar', Index: 8.1 },
    { Month: 'Apr', Index: 8.5 }
  ];

  const collateralCoverageData = [
    { type: 'Investment', value: 450000, color: '#1e40af' },
    { type: 'Bills Coverage', value: 465000, color: '#34d399' },
  ];

  const repaymentTrendData = [
    { month: 'Jan', delayed: 8, early: 12, total: 20 },
    { month: 'Feb', delayed: 5, early: 15, total: 20 },
    { month: 'Mar', delayed: 3, early: 17, total: 20 },
    { month: 'Apr', delayed: 4, early: 16, total: 20 },
  ];

  // --- NEW DATA MOCKS FOR MISSING CHARTS ---

  // 1. Buyer Cooperation (Credit Risk) - Pie Chart Data
  const buyerCooperationData = [
    { name: 'Early Payment', value: dealData.mill.lastPayments.early, color: '#34d399' }, // green
    { name: 'On Time Payment', value: dealData.mill.lastPayments.onTime, color: '#1e40af' }, // blue
    { name: 'Delayed Payment', value: dealData.mill.lastPayments.delayed, color: '#ef4444' }, // red
  ];

  // 2. WH/Buyer Industry Status (Collateral Ecosystem) - Area Chart Data
  const tradedVolumeData = [
    { month: 'Oct 23', millVolume: 8, industryAvg: 10 },
    { month: 'Nov 23', millVolume: 9.5, industryAvg: 11 },
    { month: 'Dec 23', millVolume: 10, industryAvg: 10.5 },
    { month: 'Jan 24', millVolume: 12, industryAvg: 11.5 },
  ]; // Volumes in 'Cr'

  // 3. SOP Compliance (Warehouse Ops) - Bar Chart Data
  const sopComplianceData = [
    { metric: 'QC Audit Score', score: 90 },
    { metric: 'W.House Licensing', score: 100 },
    { metric: 'Inventory Match Rate', score: 95 },
  ];
  
  // 4. Operational Coordination (Collateral Ecosystem) - Bar Chart Data (New addition)
  const operationalCoordinationMetrics = [
    { month: 'Dec', verificationTime: 2.1, disbursementTime: 1.5 }, // Days
    { month: 'Jan', verificationTime: 1.8, disbursementTime: 1.2 },
    { month: 'Feb', verificationTime: 2.5, disbursementTime: 1.4 },
    { month: 'Mar', verificationTime: 1.9, disbursementTime: 1.1 },
  ];
  // --- END NEW DATA MOCKS ---


  return (
    <PageLayout>
      <div className="mb-6">
        <Link to="/explore" className="flex items-center text-primary hover:text-primary/80 mb-4">
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="text-sm">Back to Dashboard</span>
        </Link>

        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="md:col-span-2 bg-white rounded-lg shadow-sm border p-6">
              <div className="flex flex-wrap gap-2 justify-between ">
                <h2 className="text-2xl font-bold ">{dealData.name} Details</h2>
                <div className="flex flex-wrap gap-2">
                  <Button className=" mb-4" ><Share2 className="h-4 w-4" />Share</Button>
                  <Button className=" mb-4" > <Download className="h-4 w-4" />Download</Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline" className="font-medium">Rating: {dealData.rating}</Badge>
                <Badge variant="outline" className="font-medium">Type: {dealData.type}</Badge>
              </div>
              <div className="flex flex-wrap justify-between justify-center items-center">
                <p className="font-medium mb-2"><strong>{dealData.investors} investors</strong></p>
                <Button className="mb-2" onClick={handleInvest}>Invest Now</Button>
              </div>


              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2 overflow-hidden">
                <div className="bg-primary h-full" style={{ width: `${dealData.progress}%` }}></div>
              </div>
              <div className="flex justify-between text-sm mb-5">
                <span>{dealData.invested} invested</span>
                <span>{dealData.remaining} remaining</span>
              </div>

              {/* Info Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-sm text-muted-foreground">Expected Gross Yield</p>
                  <h3 className="text-lg font-bold">13%</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-sm text-muted-foreground">Expected Net Yield</p>
                  <h3 className="text-lg font-bold">11.8%</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-sm text-muted-foreground">Total Investment</p>
                  <h3 className="text-lg font-bold">{dealData.totalInvestment}</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-sm text-muted-foreground">Bills Against Investment</p>
                  <h3 className="text-lg font-bold">{dealData.billsAgainst}</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">

                  <p className="text-sm text-muted-foreground pt-2">Tenure</p>
                  <h3 className="text-lg font-bold">15 Days</h3>
                </div>
              </div>

              {/* Company Overview */}
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-3">Company Overview</h3>
                {/* <p className="mb-4">{dealData.overview}</p> */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h4 className="font-medium mb-2">Krushi Score <span className="text-primary text-xl ml-2">{dealData.krishiScore}</span></h4>
                    <div className="flex w-full h-8 rounded-md overflow-hidden">
                      <div className="bg-red-500 flex-1"></div>
                      <div className="bg-orange-500 flex-1"></div>
                      <div className="bg-yellow-500 flex-1"></div>
                      <div className="bg-green-600 flex-1"></div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Maximum Credit Line: <span className="text-lg ml-2">{dealData.maxCreditLine}</span></h4>
                    <div className="relative w-full h-5 bg-gray-200 rounded-md overflow-hidden">
                      <div className="absolute left-0 top-0 h-full bg-gray-800 w-4/5"></div>
                    </div>
                  </div>
                </div>

                <table className="w-full border-collapse border border-gray-300">
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 p-2">Industry</td>
                      <td className="border border-gray-300 p-2"></td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-2">Years in Operation</td>
                      <td className="border border-gray-300 p-2">{dealData.yearsInOperation}</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-2">Annual Revenue</td>
                      <td className="border border-gray-300 p-2">{dealData.annualRevenue}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Additional Financial Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="text-center">
                  <h5 className="text-sm font-medium">Cash Flow</h5>
                  <div className="w-full bg-gray-200 rounded-full h-2 my-2">
                    <div className="bg-primary h-full rounded-full" style={{ width: `${dealData.cashFlow}%` }}></div>
                  </div>
                  <span className="text-sm">{dealData.cashFlow}</span>
                </div>

                <div className="text-center">
                  <h5 className="text-sm font-medium">Current Total Debt</h5>
                  <p className="font-bold">{dealData.totalDebt}</p>
                </div>

                <div className="text-center">
                  <h5 className="text-sm font-medium">Repayment Strength</h5>
                  <div className="w-full bg-gray-200 rounded-full h-2 my-2">
                    <div className="bg-primary h-full rounded-full" style={{ width: `${dealData.repaymentStrength}%` }}></div>
                  </div>
                  <span className="text-sm">{dealData.repaymentStrength}</span>
                </div>
              </div>
            </div>

            {/* Sidebar - Investment Calculator */}
            <div className="bg-white rounded-lg shadow-sm border p-6 h-fit sticky top-6">
              <h3 className="font-bold mb-4">Investment Calculator</h3>

              <div className="mb-4">
                <label htmlFor="investment-slider" className="block text-sm mb-2">Investment Amount</label>
                <input
                  type="range"
                  id="investment-slider"
                  min="50000"
                  max="1000000"
                  step="10000"
                  value={investmentAmount}
                  onChange={handleInvestmentSliderChange}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <p className="text-xl font-bold mt-2">₹{investmentAmount.toLocaleString()}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-md mb-4">
                <p className="flex justify-between mb-1">
                  <span>Minimum investment:</span>
                  <strong>₹50,000</strong>
                </p>
                <p className="flex justify-between mb-1">
                  <span>Total Investment:</span>
                  <strong>₹{investmentAmount.toLocaleString()}</strong>
                </p>
                <p className="flex justify-between mb-1">
                  <span>Expected Returns:</span>
                  <strong>₹{expectedReturns.toLocaleString()}</strong>
                </p>
                <p className="flex justify-between text-green-600 font-medium">
                  <span>Total Income:</span>
                  <strong>₹{totalIncome.toLocaleString()}</strong>
                </p>
                <p className="flex justify-between mb-1">
                  <span>Exp.Agreecred fess:</span>
                  <strong>₹300</strong>
                </p>
              </div>

              <Button className="w-full mb-4" onClick={handleInvest}>
                Invest Now
              </Button>

              <Button variant="outline" className="w-full mb-4" onClick={toggleWatchlist}>
                {addedToWatchlist ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Added to Watchlist
                  </>
                ) : (
                  <>
                    <Star className="mr-2 h-4 w-4" />
                    Add to Watchlist
                  </>
                )}
              </Button>

              <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">

                <li>Returns payout on Maturity</li>

                <li>Returns subject to TDS</li>
              </ul>

              <div className="mt-6">
                <h4 className="font-medium mb-2">Quick Access</h4>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <FileText className="h-4 w-4 mr-2" /> View Smart Contract
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Download className="h-4 w-4 mr-2" /> Download Risk Memo
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* === TOP LEVEL TABS: ENTERPRISE & VENDOR (Original Position) === */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-2 py-5">
            <TabsList className="w-full grid grid-cols-2 mb-6 ">
              <TabsTrigger value="enterprise" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Enterprise</TabsTrigger>
              <TabsTrigger value="vendor" className="flex-1 py-3 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Vendor</TabsTrigger>
            </TabsList>

            <TabsContent value="enterprise" className="pt-4">
              <Tabs value={activeEnterpriseTab} onValueChange={setActiveEnterpriseTab} className="w-full">
                <TabsList className="border-b border-gray-200 mb-6">
                  <TabsTrigger value="aboutEnterprise" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    About Enterprise
                  </TabsTrigger>
                  <TabsTrigger value="enterprisePastPayments" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    Enterprise Past Payments
                  </TabsTrigger>
                  <TabsTrigger value="keyFinancialFigures" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    Key Financial Figure
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="aboutEnterprise" className="pt-4">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <div className="mt-8">
                        <h3 className="text-lg font-semibold mb-3">Mill (Buyer): Shree Agro Mill Pvt Ltd</h3>
                        <p className="flex items-center text-gray-600 mb-4">
                          <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                          Jalna, Maharashtra | Verified Buyer (Grade A)
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-sm font-medium mb-3">Mill Profile</h4>
                            <div className="space-y-2">
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">Registered Entity</p>
                                <p className="text-sm">Pvt Ltd (CIN verified)</p>
                              </div>
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">Verified Mandate Agreement</p>
                                <p className="text-sm flex items-center">
                                  <Check className="h-4 w-4 text-green-500 mr-1" /> Yes
                                </p>
                              </div>
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">Operational Since</p>
                                <p className="text-sm">2009</p>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-3">Mill Transaction Insights</h4>
                            <div className="space-y-2">
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">Total Traded Volume</p>
                                <p className="text-sm">₹8.2 Cr</p>
                              </div>
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">No. of Traders Linked</p>
                                <p className="text-sm">12</p>
                              </div>
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">Last 5 Payments</p>
                                <p className="text-sm">2 Early, 2 On Time, 1 Delayed</p>
                              </div>
                              <div className="grid grid-cols-2">
                                <p className="text-sm text-gray-500">Avg Delay Trend</p>
                                <div className="flex items-center">
                                  <span className="text-sm text-red-500 mr-1">↗</span>
                                  <span className="text-sm">4.5 Days</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
                          <p className="text-sm flex items-center text-amber-800">
                            <span className="text-amber-500 mr-2">⚠️</span>
                            Mill Warning Signal: Increase in delayed payments by 18% this quarter.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="enterprisePastPayments" className="pt-4">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-gray-50">
                              <TableHead className="text-left">Enterprises</TableHead>
                              <TableHead className="text-center">Total Repaid Deals</TableHead>
                              <TableHead className="text-center">Early Repayment</TableHead>
                              <TableHead className="text-center">Delay Repayments</TableHead>
                              <TableHead className="text-center" colSpan={3}>Delay Repayments Days</TableHead>
                            </TableRow>
                            <TableRow className="bg-gray-50">
                              <TableHead></TableHead>
                              <TableHead></TableHead>
                              <TableHead></TableHead>
                              <TableHead></TableHead>
                              <TableHead className="text-center">1 to 5 Days</TableHead>
                              <TableHead className="text-center">6 to 10 Days</TableHead>
                              <TableHead className="text-center">{">"} 10 Days</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow>
                              <TableCell className="font-medium">{enterpriseData.name}</TableCell>
                              <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.totalRepaidDeals}</TableCell>
                              <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.earlyRepayment}</TableCell>
                              <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delayRepayments}</TableCell>
                              <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delays["1to5"]}</TableCell>
                              <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delays["6to10"]}</TableCell>
                              <TableCell className="text-center text-blue-700 font-semibold">{enterpriseData.repaymentStats.delays["over10"]}</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="keyFinancialFigures" className="pt-4">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Items</TableHead>
                              <TableHead>2023 (Audited)</TableHead>
                              <TableHead>2022 (Audited)</TableHead>
                              <TableHead>Change %</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {enterpriseData.financialData.items.map((item, index) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{item}</TableCell>
                                <TableCell>{enterpriseData.financialData.data2023[index]}</TableCell>
                                <TableCell>{enterpriseData.financialData.data2022[index]}</TableCell>
                                <TableCell className={enterpriseData.financialData.change[index].includes('-') ? 'text-red-500' : 'text-green-500'}>
                                  {enterpriseData.financialData.change[index]}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="vendor" className="pt-4">
              <Tabs defaultValue="aboutVendor" className="w-full">
                <TabsList className="border-b border-gray-200 mb-6">
                  <TabsTrigger value="aboutVendor" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    About Vendor
                  </TabsTrigger>
                  <TabsTrigger value="vendorPastPayments" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    Vendor Past Payments
                  </TabsTrigger>
                  <TabsTrigger value="financingHistory" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    KredX Financing History
                  </TabsTrigger>
                  <TabsTrigger value="financialEvaluation" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">
                    Financial Evaluation
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="aboutVendor">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-3">Enterprise (Trader): {vendorData.entityInfo.name}</h3>
                      <p className="flex items-center text-gray-600 mb-6">
                        <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                        {vendorData.entityInfo.location} | Trader since {vendorData.entityInfo.since} | GST & PAN Verified
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-medium mb-3">Entity Profile</h4>
                          <div className="space-y-2">
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Legal Type</p>
                              <p className="text-sm">{vendorData.entityInfo.profile.legalType}</p>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Contact Person</p>
                              <p className="text-sm">{vendorData.entityInfo.profile.contactPerson}</p>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Total Loans Availed</p>
                              <p className="text-sm">{vendorData.entityInfo.profile.totalLoans}</p>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Default Rate</p>
                              <p className="text-sm">{vendorData.entityInfo.profile.defaultRate}</p>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Average Delay</p>
                              <p className="text-sm">{vendorData.entityInfo.profile.averageDelay}</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium mb-3">Trader-Specific Metrics</h4>
                          <div className="space-y-2">
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Entity Risk Score</p>
                              <div className="flex items-center">
                                <div className="h-2 mr-2 w-20 bg-gray-200 rounded-full overflow-hidden">
                                  <div className="h-full bg-orange-500" style={{ width: '47%' }}></div>
                                </div>
                                <span className="text-sm">{vendorData.entityInfo.metrics.riskScore}</span>
                                <span className="ml-2 text-red-500">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
                                    <polyline points="17 18 23 18 23 12"></polyline>
                                  </svg>
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Entity Credit Tier</p>
                              <p className="text-sm">{vendorData.entityInfo.metrics.creditTier}</p>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Invoices Funded via AgriCred</p>
                              <p className="text-sm">{vendorData.entityInfo.metrics.invoicesFunded}</p>
                            </div>
                            <div className="grid grid-cols-2">
                              <p className="text-sm text-gray-500">Active Deals Now</p>
                              <p className="text-sm">{vendorData.entityInfo.metrics.activeDeals}</p>
                            </div>
                          </div>

                          <div className="mt-6">
                            <h4 className="text-xs font-medium mb-2">Repayment Pattern</h4>
                            <div className="flex gap-2">
                              <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-green-500" style={{ width: "67%" }}></div>
                                <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">67% On time</span>
                              </div>
                              <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-yellow-500" style={{ width: "25%" }}></div>
                                <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">25% &lt;5 days</span>
                              </div>
                              <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-red-500" style={{ width: "8%" }}></div>
                                <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">8% &gt;5 days</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="vendorPastPayments">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-gray-50">
                              <TableHead className="text-left">Enterprises</TableHead>
                              <TableHead className="text-center">Total Repaid Deals</TableHead>
                              <TableHead className="text-center">Early Repayment</TableHead>
                              <TableHead className="text-center">Delay Repayments</TableHead>
                              <TableHead className="text-center" colSpan={3}>Delay Repayments Days</TableHead>
                            </TableRow>
                            <TableRow className="bg-gray-50">
                              <TableHead></TableHead>
                              <TableHead></TableHead>
                              <TableHead></TableHead>
                              <TableHead></TableHead>
                              <TableHead className="text-center">1 to 5 Days</TableHead>
                              <TableHead className="text-center">6 to 10 Days</TableHead>
                              <TableHead className="text-center">{">"} 10 Days</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {vendorData.enterprises.map((enterprise, index) => (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{enterprise.name}</TableCell>
                                <TableCell className="text-center text-blue-700 font-semibold">{enterprise.totalDeals}</TableCell>
                                <TableCell className="text-center text-blue-700 font-semibold">{enterprise.earlyRepay}</TableCell>
                                <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delayRepay}</TableCell>
                                <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delays["1to5"]}</TableCell>
                                <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delays["6to10"]}</TableCell>
                                <TableCell className="text-center text-blue-700 font-semibold">{enterprise.delays["over10"]}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="financingHistory">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-3 h-3 rounded-full bg-blue-600 mr-2"></div>
                        <span className="text-sm">Funded</span>
                        <div className="w-3 h-3 rounded-full bg-teal-400 mr-2"></div>
                        <span className="text-sm">Received</span>
                        <div className="ml-2 text-sm font-medium">1.50 Cr</div>
                      </div>

                      <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsBarChart
                            data={financingData.months.map((month, i) => ({
                              month,
                              funded: financingData.funded[i],
                              received: financingData.received[i],
                            }))}
                            barGap={0}
                            barSize={20}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="funded" name="Funded" fill="#2563eb" />
                            <Bar dataKey="received" name="Received" fill="#2dd4bf" />
                          </RechartsBarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="financialEvaluation">
                  <Card className="shadow-sm">
                    <CardContent className="p-6">
                      <div>
                        <div className="flex space-x-4 mb-4">
                          <Button
                            variant="ghost"
                            onClick={() => setFinancialView("revenue")}
                            className={`rounded-full ${financialView === "revenue" ? "bg-teal-500 text-white hover:bg-teal-600" : "text-gray-700 hover:bg-gray-100"}`}
                          >
                            Revenue & Profitability
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => setFinancialView("leverage")}
                            className={`rounded-full ${financialView === "leverage" ? "bg-teal-500 text-white hover:bg-teal-600" : "text-gray-700 hover:bg-gray-100"}`}
                          >
                            Leverage
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => setFinancialView("liquidity")}
                            className={`rounded-full ${financialView === "liquidity" ? "bg-teal-500 text-white hover:bg-teal-600" : "text-gray-700 hover:bg-gray-100"}`}
                          >
                            Liquidity
                          </Button>
                        </div>

                        {financialView === "revenue" && (
                          <>
                            <div className="flex items-center gap-4 mb-4 flex-wrap">
                              <div className="w-3 h-3 bg-teal-400 mr-2"></div>
                              <span className="text-sm">PAT</span>
                              <div className="w-3 h-3 bg-blue-400 mr-2"></div>
                              <span className="text-sm">EBITDA</span>
                              <div className="w-3 h-3 bg-blue-700 mr-2"></div>
                              <span className="text-sm">Revenue</span>
                              <div className="h-[2px] w-6 bg-green-500 mr-2"></div>
                              <span className="text-sm">EBITDA Margins</span>
                            </div>

                            <div className="h-72">
                              <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart
                                  data={financialData.years.map((year, i) => ({
                                    year,
                                    revenue: financialData.revenue[i],
                                    ebitda: financialData.ebitda[i],
                                    pat: financialData.pat[i],
                                    margins: financialData.margins[i]
                                  }))}
                                  barGap={0}
                                  barSize={40}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="year" />
                                  <YAxis yAxisId="left" />
                                  <YAxis yAxisId="right" orientation="right" />
                                  <Tooltip />
                                  <Bar yAxisId="left" dataKey="revenue" name="Revenue" fill="#1e40af" />
                                  <Bar yAxisId="left" dataKey="ebitda" name="EBITDA" fill="#60a5fa" />
                                  <Bar yAxisId="left" dataKey="pat" name="PAT" fill="#2dd4bf" />
                                  <Line yAxisId="right" type="monotone" dataKey="margins" name="Margins" stroke="#22c55e" />
                                </RechartsBarChart>
                              </ResponsiveContainer>
                            </div>
                          </>
                        )}

                        {financialView === "leverage" && (
                          <>
                            <div className="flex items-center gap-4 mb-4 flex-wrap">
                              <div className="w-3 h-3 bg-blue-700 mr-2"></div>
                              <span className="text-sm">Equity</span>
                              <div className="w-3 h-3 bg-teal-400 mr-2"></div>
                              <span className="text-sm">Debt</span>
                              <div className="h-[2px] w-6 bg-green-500 mr-2"></div>
                              <span className="text-sm">Leverage</span>
                              <div className="ml-auto text-sm font-medium">2 %</div>
                            </div>

                            <div className="h-80">
                              <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart
                                  data={leverageData.years.map((year, i) => ({
                                    year,
                                    equity: leverageData.equity[i],
                                    debt: leverageData.debt[i],
                                    leverage: leverageData.leverage[i]
                                  }))}
                                  barGap={0}
                                  barSize={40}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="year" />
                                  <YAxis yAxisId="left" />
                                  <YAxis yAxisId="right" orientation="right" />
                                  <Tooltip />
                                  <Bar yAxisId="left" dataKey="equity" name="Equity" fill="#1e40af" />
                                  <Bar yAxisId="left" dataKey="debt" name="Debt" fill="#2dd4bf" />
                                  <Line yAxisId="right" type="monotone" dataKey="leverage" name="Leverage" stroke="#22c55e" />
                                </RechartsBarChart>
                              </ResponsiveContainer>
                            </div>
                          </>
                        )}

                        {financialView === "liquidity" && (
                          <>
                            <div className="flex items-center gap-4 mb-4 flex-wrap">
                              <div className="w-3 h-3 bg-blue-400 mr-2"></div>
                              <span className="text-sm">Cash & Equivalents</span>
                              <div className="w-3 h-3 bg-teal-400 mr-2"></div>
                              <span className="text-sm">Payables</span>
                              <div className="w-3 h-3 bg-blue-800 mr-2"></div>
                              <span className="text-sm">Receivables</span>
                              <div className="h-[2px] w-6 bg-green-500 mr-2"></div>
                              <span className="text-sm">Current Ratio</span>
                              <div className="ml-auto text-sm font-medium">1.8 %</div>
                            </div>

                            <div className="h-80">
                              <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart
                                  data={liquidityData.years.map((year, i) => ({
                                    year,
                                    cash: liquidityData.cash[i],
                                    payables: liquidityData.payables[i],
                                    receivables: liquidityData.receivables[i],
                                    currentRatio: liquidityData.currentRatio[i]
                                  }))}
                                  barGap={0}
                                  barSize={40}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="year" />
                                  <YAxis yAxisId="left" />
                                  <YAxis yAxisId="right" orientation="right" />
                                  <Tooltip />
                                  <Bar yAxisId="left" dataKey="cash" name="Cash & Equivalents" fill="#60a5fa" />
                                  <Bar yAxisId="left" dataKey="payables" name="Payables" fill="#2dd4bf" />
                                  <Bar yAxisId="left" dataKey="receivables" name="Receivables" fill="#1e40af" />
                                  <Line yAxisId="right" type="monotone" dataKey="currentRatio" name="Current Ratio" stroke="#22c55e" />
                                </RechartsBarChart>
                              </ResponsiveContainer>
                            </div>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>
          </Tabs>
          {/* END of Top Tabs (Enterprise/Vendor) */}

          <DealTabs />
          
          {/* === START OF BOTTOM RISK TABS SECTION (UPDATED) === */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-6 border-b pb-2">Deal-Specific Risk Deep Dive</h2>

            <Tabs value={activeRiskTab} onValueChange={setActiveRiskTab} className="w-full mb-6">
              <TabsList className="w-full grid grid-cols-4 mb-6">
                <TabsTrigger value="industryRisk" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Industry Risk</TabsTrigger>
                <TabsTrigger value="creditRisk" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Credit Risk</TabsTrigger>
                <TabsTrigger value="collateralEcosystem" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Collateral Ecosystem</TabsTrigger>
                <TabsTrigger value="warehouseOps" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-agricred-green rounded-none">Warehouse Ops</TabsTrigger>
              </TabsList>

              {/* 1. INDUSTRY RISK TAB CONTENT (Charts were already complete) */}
              <TabsContent value="industryRisk" className="pt-4">
                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <Tabs value={activeIndustryRiskTab} onValueChange={setActiveIndustryRiskTab} className="w-full">
                      <TabsList className="border-b border-gray-200 mb-6 grid grid-cols-3">
                        <TabsTrigger value="developmentProspects" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Development Prospects
                        </TabsTrigger>
                        <TabsTrigger value="priceVolatility" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Price Volatility
                        </TabsTrigger>
                        <TabsTrigger value="industryCompetition" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Industry Competition
                        </TabsTrigger>
                      </TabsList>

                      {/* SUB-CATEGORY CONTENT: Development Prospects (LineChart) */}
                      <TabsContent value="developmentProspects" className="pt-4">
                          <h4 className="text-lg font-semibold mb-2">Development Prospects (Growth & Macro)</h4>
                          <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Future demand & price trend of stored commodity.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Agmarknet, FAO, Ministry of Agriculture, NCDEX futures.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Numeric (score/% change)</p>
                          </div>
                          <p className="text-sm mb-3">The **Tur (Arhar)** commodity market is highly sensitive to monsoon patterns. While domestic consumption is stable, a **+12.5% YoY** increase in area sown suggests strong supply in the coming season, potentially leading to price compression.</p>
                          <div className="h-60 w-full my-4">
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={devProspectsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="Quarter" />
                                  <YAxis unit="%" />
                                  <Tooltip formatter={(value) => [`${value}%`, 'Price Change']} />
                                  <Line type="monotone" dataKey="change" stroke="#22c55e" strokeWidth={2}>
                                    {devProspectsData.map((entry, index) => (
                                      // Note: Cell fill used here is slightly redundant for LineChart but preserved from original for consistency if converting to Area/Bar
                                      <Cell key={`cell-${index}`} fill={entry.change >= 0 ? '#22c55e' : '#ef4444'} />
                                    ))}
                                  </Line>
                                  <Line type="monotone" dataKey="change" stroke="#22c55e" strokeWidth={2}>
                                      {devProspectsData.map((entry, index) => (
                                          <Cell key={`cell-${index}`} stroke={entry.change >= 0 ? '#22c55e' : '#ef4444'} />
                                      ))}
                                  </Line>
                                </LineChart>
                              </ResponsiveContainer>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-md">
                            <p className="text-sm font-medium">Expected Arrival: <span className="text-primary">June–July</span></p>
                            <p className="text-sm text-muted-foreground">Indicates higher near-term supply risk due to early harvest timing.</p>
                          </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: Price Volatility (BarChart) */}
                      <TabsContent value="priceVolatility" className="pt-4">
                          <h4 className="text-lg font-semibold mb-2">Price Volatility & Market Risk</h4>
                          <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Historical fluctuation in commodity price.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> NCDEX, MCX, FAO.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Numeric (% volatility)</p>
                          </div>
                          <div className="grid grid-cols-3 gap-4 mb-3">
                            <div>
                              <p className="text-sm text-gray-500">Last Market Price</p>
                              <p className="text-lg font-bold">{dealData.commodity.lastPrice}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">MSP</p>
                              <p className="text-lg font-bold text-green-600">{dealData.commodity.msp}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Volatility Index</p>
                              <p className={`text-lg font-bold ${dealData.commodity.priceVolatility.level === 'high' ? 'text-red-600' : 'text-green-600'}`}>
                                {dealData.commodity.priceVolatility.value} ({dealData.commodity.priceVolatility.level.toUpperCase()})
                              </p>
                            </div>
                          </div>
                          <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsBarChart data={volatilityData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="Category" />
                                <YAxis unit="%" domain={[0, 15]}/>
                                <Tooltip formatter={(value) => [`${value}%`, 'Volatility']} />
                                <Bar dataKey="Volatility">
                                  {volatilityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.Category === 'Current' ? '#ff9800' : (entry.Category === 'Industry Avg' ? '#3f51b5' : '#4caf50')} />
                                  ))}
                                </Bar>
                              </RechartsBarChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                            <h5 className="font-medium text-yellow-800 mb-2">Price Outlook Insight</h5>
                            <p className="text-sm">Consensus is for price compression. High risk of price falling below MSP post-harvest.</p>
                            <p className="text-xs mt-1 italic">Simulation Insight: "{dealData.commodity.insight}"</p>
                          </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: Industry Competition (LineChart) */}
                      <TabsContent value="industryCompetition" className="pt-4">
                          <h4 className="text-lg font-semibold mb-2">Industry Competition & Supplier Base</h4>
                          <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Number of active buyers/sellers in market.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> APMC, trade associations.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Numeric/Categorical</p>
                          </div>
                          <p className="text-sm mb-3">The mill operates in a region with **12 linked traders**, indicating a diverse, but highly competitive, local supply chain for the commodity.</p>
                          <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={competitionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="Month" />
                                <YAxis domain={[6, 9]}/>
                                <Tooltip formatter={(value) => [value, 'Competition Index']} />
                                <Line type="monotone" dataKey="Index" stroke="#f43f5e" strokeWidth={2} activeDot={{ r: 8 }} />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-md">
                            <p className="text-sm">The mill is a **Grade A verified buyer**, which provides a competitive edge over smaller mills, but high commodity supply competition (from acreage increase) may squeeze margins for all players.</p>
                          </div>
                      </TabsContent>
                    </Tabs>
                    {/* NESTED TABS END HERE */}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* 2. CREDIT RISK TAB CONTENT (UPDATED: Added Buyer Cooperation Chart) */}
              <TabsContent value="creditRisk" className="pt-4">
                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <Tabs value={activeCreditRiskTab} onValueChange={setActiveCreditRiskTab} className="w-full">
                      <TabsList className="border-b border-gray-200 mb-6 grid grid-cols-3">
                        <TabsTrigger value="profitability" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Profitability
                        </TabsTrigger>
                        <TabsTrigger value="solvency" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Solvency
                        </TabsTrigger>
                        <TabsTrigger value="buyerCooperation" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Buyer Cooperation
                        </TabsTrigger>
                      </TabsList>

                      {/* SUB-CATEGORY CONTENT: Profitability (BarChart) */}
                      <TabsContent value="profitability" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">Profitability Trend (Mill)</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Ability of the buyer (Mill) to generate consistent profits.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Audited Financial Statements, Credit Reports.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Numeric (Growth %, Margin)</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <p className="text-sm">Revenue Growth (YoY): <strong className={dealData.revenueGrowth.includes('-') ? 'text-red-500' : 'text-green-600'}>{dealData.revenueGrowth}</strong></p>
                            <p className="text-sm">Profits After Tax: <strong>{dealData.profitsAfterTax}</strong></p>
                            <p className="text-sm">Financial Year: <strong>{dealData.financialYear}</strong></p>
                            <p className="text-sm">Repayment Strength: <strong className="text-primary">{dealData.repaymentStrength}%</strong></p>
                          </div>
                          <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart
                                  data={financialData.years.map((year, i) => ({
                                    year,
                                    revenue: financialData.revenue[i],
                                    pat: financialData.pat[i],
                                  }))}
                                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="year" />
                                  <YAxis />
                                  <Tooltip formatter={(value) => [`₹${value} Cr`, 'Amount']} />
                                  <Bar dataKey="revenue" name="Revenue (Cr)" fill="#1e40af" />
                                  <Bar dataKey="pat" name="PAT (Cr)" fill="#2dd4bf" />
                                </RechartsBarChart>
                              </ResponsiveContainer>
                          </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: Solvency (BarChart) */}
                      <TabsContent value="solvency" className="pt-4">
                          <h4 className="text-lg font-semibold mb-2">Solvency & Debt Position</h4>
                          <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Buyer's capacity to meet long-term financial obligations.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Audited Financial Statements (Debt, Equity, Cash Flow).</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Numeric (Ratios/Absolute Value)</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <p className="text-sm">Current Total Debt: <strong>{dealData.totalDebt}</strong></p>
                            <p className="text-sm">Total Company Debt: <strong>{dealData.companyDebt}</strong></p>
                            <p className="text-sm">Cash Flow Index: <strong className="text-primary">{dealData.cashFlow}</strong></p>
                            <p className="text-sm">Maximum Credit Line: <strong>{dealData.maxCreditLine}</strong></p>
                          </div>
                          <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart data={leverageData.years.map((year, i) => ({
                                    year,
                                    debt: leverageData.debt[i],
                                    equity: leverageData.equity[i],
                                  }))}
                                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="year" />
                                  <YAxis />
                                  <Tooltip />
                                  <Bar dataKey="debt" name="Debt (Lacs)" fill="#f97316" />
                                  <Bar dataKey="equity" name="Equity (Lacs)" fill="#1e40af" />
                                </RechartsBarChart>
                              </ResponsiveContainer>
                          </div>
                          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                            <p className="text-sm font-medium text-red-800">Warning: Debt figures should be monitored, leveraging historical repayment strength as a mitigation factor.</p>
                          </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: Buyer Cooperation (PieChart Added) */}
                      <TabsContent value="buyerCooperation" className="pt-4">
                          <h4 className="text-lg font-semibold mb-2">Buyer (Mill) Cooperation</h4>
                          <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Mill's compliance with payment terms and commitment to the deal structure.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Internal Payment History, Mandate Agreements.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Categorical/Numeric (Delay Days, Agreement Status)</p>
                          </div>
                          <div className="space-y-2 mb-4">
                            <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Verified Mandate Agreement: **{dealData.mill.mandateAgreement ? 'Yes' : 'No'}**</p>
                            <p className="text-sm">Buyer Entity Type: **{dealData.mill.entityType}**</p>
                            <p className="text-sm">Buyer Verified Status: **{dealData.mill.verifiedStatus}**</p>
                            <p className="text-sm">Last 5 Payments: **{dealData.mill.lastPayments.early} Early, {dealData.mill.lastPayments.onTime} On Time, {dealData.mill.lastPayments.delayed} Delayed**</p>
                          </div>

                          {/* PIE CHART IMPLEMENTATION */}
                          <div className="h-60 w-full my-4">
                              <ResponsiveContainer width="100%" height="100%">
                                  <PieChart>
                                      <Pie
                                          data={buyerCooperationData}
                                          dataKey="value"
                                          nameKey="name"
                                          cx="50%"
                                          cy="50%"
                                          outerRadius={80}
                                          fill="#8884d8"
                                          label
                                      >
                                          {buyerCooperationData.map((entry, index) => (
                                              <Cell key={`cell-${index}`} fill={entry.color} />
                                          ))}
                                      </Pie>
                                      <Tooltip formatter={(value, name) => [value, name]} />
                                  </PieChart>
                              </ResponsiveContainer>
                              <div className="flex justify-center gap-4 mt-2">
                                  {buyerCooperationData.map((entry) => (
                                      <div key={entry.name} className="flex items-center">
                                          <div className="w-3 h-3 rounded-full mr-1" style={{ backgroundColor: entry.color }}></div>
                                          <span className="text-sm">{entry.name} ({entry.value})</span>
                                      </div>
                                  ))}
                              </div>
                          </div>
                          {/* END PIE CHART IMPLEMENTATION */}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* 3. COLLATERAL ECOSYSTEM TAB CONTENT (UPDATED: Added WH/Buyer Status Chart AND Operational Coordination Chart) */}
              <TabsContent value="collateralEcosystem" className="pt-4">
                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <Tabs value={activeCollateralTab} onValueChange={setActiveCollateralTab} className="w-full">
                      <TabsList className="border-b border-gray-200 mb-6 grid grid-cols-4">
                        <TabsTrigger value="creditGuarantee" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Credit Guarantee
                        </TabsTrigger>
                        <TabsTrigger value="creditHistory" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Credit History
                        </TabsTrigger>
                        <TabsTrigger value="warehouseBuyerStatus" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          WH/Buyer Industry Status
                        </TabsTrigger>
                        <TabsTrigger value="operationalCoordination" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Operational Coordination
                        </TabsTrigger>
                      </TabsList>

                      {/* SUB-CATEGORY CONTENT: Credit Guarantee (BarChart - Vertical) */}
                      <TabsContent value="creditGuarantee" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">Recourse and Guarantees</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Legal agreements protecting the investor in case of default.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Legal Documents (Recourse Agreements, Security Cheques).</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Categorical (Present/Absent)</p>
                          </div>
                        <div className="space-y-2">
                          <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Recourse Agreement Present (Lender to Trader): **Yes**</p>
                          <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Security Cheques from Vendor: **Held**</p>
                          <p className="text-sm">Primary Recourse: **Mill Invoice Acknowledgement**</p>
                          <p className="text-sm">Secondary Recourse: **Trader/Vendor**</p>
                        </div>
                        <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsBarChart data={collateralCoverageData} layout="vertical" barSize={30} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" dataKey="value" />
                                <YAxis type="category" dataKey="type" />
                                <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Amount']} />
                                <Bar dataKey="value">
                                  {collateralCoverageData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </Bar>
                              </RechartsBarChart>
                            </ResponsiveContainer>
                        </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: Credit History (BarChart - Stacked) */}
                      <TabsContent value="creditHistory" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">Trader (Vendor) Credit History</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Trader's historical performance on timely repayment of debt/deals.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> CIBIL, Internal Platforms (AgriCred History).</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Numeric (Repaid Deals, Delay Rate)</p>
                          </div>
                        <div className="space-y-2">
                          <p className="text-sm">Total Repaid Deals (AgriCred): <strong>{dealData.totalRepaidDeals}</strong></p>
                          <p className="text-sm">Early Repayment Count: <strong>{dealData.earlyRepayment}</strong></p>
                          <p className="text-sm">Delayed Repayment Count: <strong>{dealData.delayedRepayments}</strong></p>
                          <p className="text-sm">Default Rate (Trader): <strong className="text-red-600">{dealData.trader.defaultRate}</strong></p>
                        </div>
                        <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsBarChart data={repaymentTrendData} stackOffset="none" margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="early" stackId="a" fill="#34d399" name="Early Repayment" />
                                <Bar dataKey="delayed" stackId="a" fill="#ef4444" name="Delayed Repayment" />
                              </RechartsBarChart>
                            </ResponsiveContainer>
                        </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: Warehouse/Buyer Industry Status (AreaChart Added) */}
                      <TabsContent value="warehouseBuyerStatus" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">Warehouse/Buyer Industry Status</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Stability and reputation of the buyer and storage partner.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Industry Reports, Internal Grading, Third-party Audits.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Categorical (Grade A, Licensed)</p>
                          </div>
                        <div className="space-y-2">
                          <p className="text-sm">Buyer Entity Type: **{dealData.mill.entityType}**</p>
                          <p className="text-sm">Buyer Verification Grade: **{dealData.mill.verifiedStatus}**</p>
                          <p className="text-sm">Industry Credit Rating (Overall): **{dealData.rating}**</p>
                          <p className="text-sm">Total Traded Volume (Mill): **{dealData.mill.tradedVolume}**</p>
                        </div>
                        
                        {/* AREA CHART IMPLEMENTATION */}
                        <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={tradedVolumeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis unit=" Cr" />
                                    <Tooltip formatter={(value) => [`₹${value} Cr`, 'Volume']} />
                                    <Area type="monotone" dataKey="millVolume" stroke="#1e40af" fill="#1e40af40" name="Mill Traded Volume" />
                                    <Line type="monotone" dataKey="industryAvg" stroke="#f97316" strokeWidth={2} dot={false} name="Industry Average" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-md">
                            <p className="text-sm font-medium">Insight: Mill's traded volume is steadily increasing and is now competitive with the industry average, signaling stability and operational strength in the sector.</p>
                        </div>
                        {/* END AREA CHART IMPLEMENTATION */}
                      </TabsContent>
                      
                      {/* SUB-CATEGORY CONTENT: Operational Coordination (Chart Added) */}
                      <TabsContent value="operationalCoordination" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">Operational Coordination</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Alignment of operational processes (disbursement, verification) to reduce risk.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Disbursement Logs, Invoice Verification Records.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Categorical (Escrow status, Verification status)</p>
                          </div>
                        <div className="space-y-2">
                          <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Funds Disbursed via: **AgriCred Escrow Account** (Ensuring payment control)</p>
                          <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Invoices Verified by Enterprise: **Yes** (Confirmed Authenticity)</p>
                          <p className="text-sm">Bills Against Investment Ratio: **{dealData.billsAgainst} / {dealData.totalInvestment}**</p>
                        </div>
                        
                        {/* OPERATIONAL COORDINATION CHART IMPLEMENTATION */}
                        <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart data={operationalCoordinationMetrics} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis unit=" Days" domain={[0, 3]}/>
                                    <Tooltip formatter={(value) => [`${value} Days`, 'Time']} />
                                    <Bar dataKey="verificationTime" name="Avg Verification Time" fill="#1e40af" />
                                    <Bar dataKey="disbursementTime" name="Avg Disbursement Time" fill="#2dd4bf" />
                                </RechartsBarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                            <p className="text-sm font-medium text-blue-800">Insight: Average verification and disbursement times remain below 3 days, indicating efficient operational flow.</p>
                        </div>
                        {/* END OPERATIONAL COORDINATION CHART IMPLEMENTATION */}

                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* 4. WAREHOUSE OPS TAB CONTENT (UPDATED: Added SOP Compliance Chart) */}
              <TabsContent value="warehouseOps" className="pt-4">
                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <Tabs value={activeWarehouseTab} onValueChange={setActiveWarehouseTab} className="w-full">
                      <TabsList className="border-b border-gray-200 mb-6 grid grid-cols-2">
                        <TabsTrigger value="informationSharing" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          Information Sharing
                        </TabsTrigger>
                        <TabsTrigger value="sopCompliance" className="py-2 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">
                          SOP Compliance
                        </TabsTrigger>
                      </TabsList>

                      {/* SUB-CATEGORY CONTENT: Information Sharing (LineChart) */}
                      <TabsContent value="informationSharing" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">Information Sharing & Transparency</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Availability and frequency of data regarding the collateral's status and inventory.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Internal Tracking Logs, Inspection Reports.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Categorical (Real-time/Monthly/Audited)</p>
                          </div>
                        <div className="space-y-2">
                          <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Inventory Tracking: **Digital/QR Code Linked**</p>
                          <p className="text-sm flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" /> Real-time Stock Reporting: **Monthly Updates**</p>
                          <p className="text-sm">Verification: **Third-party inspection agency (Audited)**</p>
                        </div>
                        <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={repaymentTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis dataKey="month" />
                                  <YAxis />
                                  <Tooltip />
                                  <Line type="monotone" dataKey="total" stroke="#1e40af" strokeWidth={2} name="Total Inventory" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                      </TabsContent>

                      {/* SUB-CATEGORY CONTENT: SOP Compliance (BarChart - Horizontal Added) */}
                      <TabsContent value="sopCompliance" className="pt-4">
                        <h4 className="text-lg font-semibold mb-2">SOP Compliance & Quality Control</h4>
                        <div className="p-3 bg-gray-100 rounded-md mb-4">
                              <p className="text-sm"><strong className="font-medium">Definition:</strong> Adherence to Standard Operating Procedures for storage, quality, and logistics.</p>
                              <p className="text-sm"><strong className="font-medium">Data Sources:</strong> Warehouse Audit Reports, QC Certificates.</p>
                              <p className="text-sm"><strong className="font-medium">Data Type:</strong> Categorical (SOP Compliant/Deviation)</p>
                          </div>
                        <div className="space-y-3">
                          <p className="text-sm"><strong className="font-medium">Storage Location:</strong> Third-party licensed warehouse in Nanded, Maharashtra.</p>
                          <p className="text-sm"><strong className="font-medium">Quality Check:</strong> Performed before dispatch (SOP Compliant).</p>
                          <p className="text-sm"><strong className="font-medium">Latest QC Report:</strong> Moisture content 9.5% (Within SOP limit of 12%).</p>
                        </div>
                        
                        {/* SOP COMPLIANCE CHART IMPLEMENTATION (Horizontal Bar Chart) */}
                        <div className="h-60 w-full my-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsBarChart data={sopComplianceData} layout="vertical" barSize={15} margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis type="number" domain={[0, 100]} unit="%" />
                                    <YAxis type="category" dataKey="metric" />
                                    <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                                    <Bar dataKey="score" fill="#22c55e">
                                        {sopComplianceData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.score < 90 ? '#ef4444' : '#22c55e'} />
                                        ))}
                                    </Bar>
                                </RechartsBarChart>
                            </ResponsiveContainer>
                        </div>
                        {/* END SOP COMPLIANCE CHART IMPLEMENTATION */}

                        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                          <p className="text-sm font-medium text-blue-800">Logistics Chain: Farm/Trader ➡️ QC/Warehouse ➡️ Mill (Buyer)</p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          {/* === END OF BOTTOM RISK TABS SECTION === */}
          
          
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm mt-5 p-2 mb-6">
            {/* Main Content */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold flex items-center">
                  Risk Migration Factors
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 dealdetail ">
                <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                  <h1 className="text-lg font-bold my-2">Security Cheques</h1>
                  <p>These are undated,no amount mentioned cheques by vendor,which are used in case of any delay in payment by vendor.</p>
                </div>
                <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                  <h1 className="text-lg font-bold my-2">Payment to vendor in AgriCred Escrow</h1>
                  <p>In this arrangement,the enterprise agrees to send the invoice amount to the vendor's escrow account managed by AgriCred.</p>
                </div>
                <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                  <h1 className="text-lg font-bold my-2">Invoices Verified by Enterprise</h1>
                  <p>Authenticity of invoices are confirmed from ERP of enterprise or via email confirmation from enterprise or any other mode of confirmation.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 dealdetail mt-5 pb-5 ">
                <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                  <h1 className="text-lg font-bold my-2">Undertaking</h1>
                  <p>Undertaking shared by the Enterprise.</p>
                </div>
                <div className="card rounded-lg border bg-card text-card-foreground shadow-sm p-5">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-lov-id="src\components\explore\DealCard.tsx:87:14" data-lov-name="CheckCircle" data-component-path="src\components\explore\DealCard.tsx" data-component-line="87" data-component-file="DealCard.tsx" data-component-name="CheckCircle" data-component-content="%7B%22className%22%3A%22w-3%20h-3%20mr-1%22%7D"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                  <h1 className="text-lg font-bold my-2">Recourse Agreement Present</h1>
                  <p>This agreement defines that in case of default by the Enterprise (mill),the financier has full legal rights to recover the due amount from the farming entity or vendor (borrower) that has
                    acknowledged the invoice.it includes clauses for arbitration,repayment obligations,and enterprise liability acknowledgement</p>
                </div>
              </div>
            </div>
          </div>


        </div>


      </div>


    </PageLayout>
  );
};

export default DealDetail;