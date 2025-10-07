import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from "recharts";
import RiskBadge from "@/components/ui/RiskBadge";
import { ArrowUpRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { PortfolioChart } from "@/components/dashboard/PortfolioChart";
import { MaturityTimeline } from "@/components/dashboard/MaturityTimeline";
import { RecentDeals } from "@/components/dashboard/RecentDeals";
import { 
  Wallet, 
  TrendingUp, 
  LayoutGrid, 
  Clock 
} from "lucide-react";

// Define the Deal interface to fix the type error
interface Deal {
  id: string;
  entity: string;
  irr: string;
  tenure: string;
  status: "onTrack" | "delayed" | "defaulted";
}

const Dashboard = () => {
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"];

  const portfolioAllocation = [
    { name: "Tur (Arhar)", value: 32 },
    { name: "Wheat", value: 28 },
    { name: "Soybean", value: 15 },
    { name: "Cotton", value: 12 },
    { name: "Mustard", value: 8 },
    { name: "Others", value: 5 },
  ];
  
  const portfolioPerformance = [
    { month: "Dec", returns: 0.82 },
    { month: "Jan", returns: 0.91 },
    { month: "Feb", returns: 0.88 },
    { month: "Mar", returns: 0.94 },
    { month: "Apr", returns: 0.97 },
    { month: "May", returns: 0.93 },
  ];
  
  const riskReturnMatrix = [
    { commodity: "Tur", risk: 58, returns: 10.5 },
    { commodity: "Wheat", risk: 42, returns: 8.7 },
    { commodity: "Soybean", risk: 52, returns: 9.2 },
    { commodity: "Cotton", risk: 65, returns: 11.2 },
    { commodity: "Mustard", risk: 38, returns: 7.8 },
  ];
  
  const regionExposure = [
    { region: "Maharashtra", exposure: 42 },
    { region: "Gujarat", exposure: 23 },
    { region: "Punjab", exposure: 18 },
    { region: "Madhya Pradesh", exposure: 12 },
    { region: "Others", exposure: 5 },
  ];
  
  const featuredDeals = [
    {
    id: "AGRI-ID-4855",
    trader: "Shakti Agro Commodities",
    commodity: "Soybean",
    location: "Latur",
    returnRate: "11.25%",
    tenure: "15 Days",
    amount: "₹50,000",
    funded: 3.8,
    total: 5,
    investors: 6,
    maturity: "10 June",
    score: 750,
    verified: true,
    creditScore: "B+",
    status: "Live Deal"
  },
  {
    id: "AGRI-ID-4870",
    trader: "Vasant Trading Co.",
    commodity: "Wheat",
    location: "Nashik",
    returnRate: "9.75%",
    tenure: "60 Days",
    amount: "₹7,50,000", 
    funded: 5.0,
    total: 7.5,
    investors: 12,
    maturity: "25 June",
    score: 730,
    verified: false,
    creditScore: "A",
    status: "Live Deal"
  },
  {
    id: "AGRI-ID-4891",
    trader: "Krishak Suppliers",
    commodity: "Mustard",
    location: "Indore",
    returnRate: "10.50%",
    tenure: "30 Days",
    amount: "₹3,20,000",
    funded: 2.5,
    total: 3.2,
    investors: 8,
    maturity: "5 July",
    score: 720,
    verified: true,
    creditScore: "B",
    status: "Live Deal"
  }
];
  
  // Sample data for metrics

  const metrics = [
    {
      title: "Total Invested",
      value: "₹ 1,24,50,000",
      icon: <Wallet className="h-5 w-5" />,
    },
    {
      title: "Average Net IRR",
      value: "14.3%",
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      title: "Active Deals",
      value: "12",
      icon: <LayoutGrid className="h-5 w-5" />,
    },
    {
      title: "Upcoming Maturities",
      value: "₹ 32,75,000",
      icon: <Clock className="h-5 w-5" />,
    },
  ];

  // Sample data for portfolio charts with green color scheme
  const tenureData = [
    { name: "Short (0-45d)", value: 35, color: "#10B981" },  // emerald-500
    { name: "Medium (46-90d)", value: 45, color: "#059669" }, // emerald-600
    { name: "Long (91-180d)", value: 20, color: "#047857" },  // emerald-700
  ];

  const loanTypeData = [
    { name: "Invoice Discounting", value: 65, color: "#34D399" }, // emerald-400
    { name: "Warehouse Receipt", value: 35, color: "#10B981" },   // emerald-500
  ];

  const riskTierData = [
    { name: "Tier 1", value: 40, color: "#10B981" },  // emerald-500 (low risk)
    { name: "Tier 2", value: 45, color: "#F59E0B" },  // amber-500 (medium risk)
    { name: "Tier 3", value: 15, color: "#EF4444" },  // red-500 (high risk)
  ];

  const commodityData = [
    { name: "Rice", value: 30, color: "#34D399" },    // emerald-400
    { name: "Wheat", value: 25, color: "#10B981" },   // emerald-500
    { name: "Cotton", value: 20, color: "#059669" },  // emerald-600
    { name: "Pulses", value: 15, color: "#047857" },  // emerald-700
    { name: "Oilseeds", value: 10, color: "#065F46" }, // emerald-800
  ];

  // Sample data for maturity timeline
  const maturityItems = [
    { id: "m1", date: "Week of 15 Jul", amount: "₹ 10,50,000", count: 3 },
    { id: "m2", date: "Week of 22 Jul", amount: "₹ 8,75,000", count: 2 },
    { id: "m3", date: "Week of 29 Jul", amount: "₹ 5,25,000", count: 1 },
    { id: "m4", date: "Week of 5 Aug", amount: "₹ 12,50,000", count: 4 },
    { id: "m5", date: "Week of 12 Aug", amount: "₹ 7,25,000", count: 2 },
    { id: "m6", date: "Week of 19 Aug", amount: "₹ 9,00,000", count: 3 },
  ];

  // Sample data for recent deals
  const recentDeals: Deal[] = [
    { id: "INV-9471", entity: "FPO-X", irr: "14.5%", tenure: "90d", status: "onTrack" },
    { id: "INV-9465", entity: "Trader Y", irr: "13.2%", tenure: "45d", status: "onTrack" },
    { id: "INV-9458", entity: "FPO-Z", irr: "15.1%", tenure: "120d", status: "delayed" },
    { id: "INV-9452", entity: "Farmer A", irr: "12.8%", tenure: "60d", status: "onTrack" },
    { id: "INV-9447", entity: "Trader B", irr: "16.2%", tenure: "30d", status: "defaulted" },
  ];

  return (
    <PageLayout>
      {/* <div className="mb-6">
        <h1 className="text-2xl font-bold">Welcome to AgriCred</h1>
        <p className="text-muted-foreground">Here's a summary of your investments</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            icon={metric.icon}
          />
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="grid grid-cols-1 gap-6">
          <PortfolioChart title="Portfolio by Tenure" data={tenureData} />
          <PortfolioChart title="Portfolio by Risk Tier" data={riskTierData} />
        </div>
        <div className="grid grid-cols-1 gap-6">
          <PortfolioChart title="Portfolio by Loan Type" data={loanTypeData} />
          <PortfolioChart title="Portfolio by Commodity" data={commodityData} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <RecentDeals deals={recentDeals} />
        </div>
        <div>
          <MaturityTimeline items={maturityItems} />
        </div>
      </div> */}

<div className=" space-y-6">
      {/* <Breadcrumbs
        items={[
          { label: "Dashboard"}
         
        ]}
      /> */}
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold">Investment Dashboard</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Total Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">₹8,75,000</p>
            <p className="text-xs text-green-600 mt-1">+₹2,25,000 (34.6%) YTD</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">YTD Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">9.68%</p>
            <p className="text-xs text-green-600 mt-1">+1.2% vs benchmark</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Active Investments</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">12</p>
            <p className="text-xs text-gray-500 mt-1">Across 5 commodities</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Portfolio Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <p className="text-2xl font-bold">47</p>
              <RiskBadge level="moderate" className="ml-2" />
            </div>
            <p className="text-xs text-amber-600 mt-1">Within risk tolerance</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Featured Deals Highlight Section */}
      <div className="mt-6">
  <div className="flex justify-between items-center mb-4">
    <h2 className="text-xl font-semibold flex items-center">
      <Star className="h-5 w-5 text-yellow-500 mr-2" />
      Featured Investment Opportunities
    </h2>
    <Button variant="outline" asChild size="sm">
      <Link to="/explore" className="flex items-center gap-1">
        View All Deals
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </Button>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {featuredDeals.map((deal) => (
      <Card key={deal.id} className="hover:shadow-md transition-shadow">
        <CardContent className="p-5 space-y-3">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-500">{deal.id}</p>
              <p className="font-semibold">{deal.trader}</p>
              <p className="text-xs text-gray-400">{deal.location}</p>
              <p className="text-xs font-medium mt-1">{deal.commodity}</p>
            </div>
            <div className="text-right text-xs">
              <p className="text-gray-500">{deal.creditScore}</p>
              <p className={`text-${deal.verified ? 'green' : 'red'}-600`}>
                {deal.verified ? "Verified" : "Unverified"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <p><strong>Return:</strong> {deal.returnRate}</p>
            <p><strong>Tenure:</strong> {deal.tenure}</p>
            <p><strong>Maturity:</strong> {deal.maturity}</p>
            <p><strong>Investors:</strong> {deal.investors}</p>
            <p><strong>Funded:</strong> ₹{deal.funded} / ₹{deal.total}L</p>
            <p><strong>Status:</strong> {deal.status}</p>
          </div>

          <Button className="w-full mt-4 bg-green-600 text-white hover:bg-green-700" asChild>
            <Link to={`/deals/${deal.id}`}>View Details</Link>
          </Button>
        </CardContent>
      </Card>
    ))}
  </div>
</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Allocation by Commodity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioAllocation}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {portfolioAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Monthly Portfolio Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={portfolioPerformance}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0.7, 1]} tickFormatter={(value) => `${(value * 100).toFixed(1)}%`} />
                  <Tooltip formatter={(value) => `${(Number(value) * 100).toFixed(2)}%`} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="returns"
                    stroke="#0088FE"
                    activeDot={{ r: 8 }}
                    name="Monthly Return"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Risk-Return Matrix by Commodity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={riskReturnMatrix}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  barSize={20}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="commodity" />
                  <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                  <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="risk" name="Risk Score" fill="#8884d8" />
                  <Bar yAxisId="right" dataKey="returns" name="Returns (%)" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Regional Exposure</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={regionExposure}
                  margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                  <YAxis dataKey="region" type="category" />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Legend />
                  <Bar dataKey="exposure" name="Exposure (%)" fill="#FF8042" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Investment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4 font-medium">Deal ID</th>
                  <th className="text-left py-2 px-4 font-medium">Commodity</th>
                  <th className="text-left py-2 px-4 font-medium">Trader</th>
                  <th className="text-left py-2 px-4 font-medium">Amount</th>
                  <th className="text-left py-2 px-4 font-medium">Expected Return</th>
                  <th className="text-left py-2 px-4 font-medium">Maturity</th>
                  <th className="text-left py-2 px-4 font-medium">Risk</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: "AGRI-ID-4832", commodity: "Tur", trader: "Shakti Agro", amount: "₹1,00,000", returns: "₹1,04,583", maturity: "17 May 2025", risk: "moderate" },
                  { id: "AGRI-ID-4521", commodity: "Wheat", trader: "Vasant Trading", amount: "₹2,50,000", returns: "₹2,59,375", maturity: "14 May 2025", risk: "low" },
                  { id: "AGRI-ID-4619", commodity: "Tur", trader: "Krishak Suppliers", amount: "₹75,000", returns: "₹78,250", maturity: "6 May 2025", risk: "moderate" },
                  { id: "AGRI-ID-4755", commodity: "Soybean", trader: "Ganesh Agro", amount: "₹1,20,000", returns: "₹1,25,400", maturity: "22 May 2025", risk: "medium-high" },
                  { id: "AGRI-ID-4689", commodity: "Cotton", trader: "Bharati Exports", amount: "₹1,50,000", returns: "₹1,57,500", maturity: "29 May 2025", risk: "medium-high" },
                ].map((investment, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-2 px-4">{investment.id}</td>
                    <td className="py-2 px-4">{investment.commodity}</td>
                    <td className="py-2 px-4">{investment.trader}</td>
                    <td className="py-2 px-4">{investment.amount}</td>
                    <td className="py-2 px-4">{investment.returns}</td>
                    <td className="py-2 px-4">{investment.maturity}</td>
                    <td className="py-2 px-4">
                      <RiskBadge level={investment.risk as any} showIcon={false} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
    </PageLayout>
  );
};

export default Dashboard;
