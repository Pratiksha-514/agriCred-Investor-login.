
import { PageLayout } from "@/components/layout/PageLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { 
  TrendingUp, TrendingDown, Calendar, 
  FileText, Filter, AlertTriangle, Search, 
  ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import PriceTrendsChart from "@/components/market/PriceTrendsChart";
import SeasonalTrendsChart from "@/components/market/SeasonalTrendsChart";
import TimeFrameSelector from "@/components/market/TimeFrameSelector";
import { Slider } from "@/components/ui/slider";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
 
  Legend,
  
} from "recharts";
import { 
  getTimeFrameData, 
  getSeasonalData, 
  timeFrameOptions, 
  marketNews,
  recentReports,
  cropOutlook,
  commoditiesComparisonData,
  priceAlerts,
  filteredCommodities,
  marketLocations,
  commodityCategories
} from "@/data/marketTrendsData";


const MarketIntelligence = () => {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState("monthly");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [searchQuery, setSearchQuery] = useState("");

  // Get data based on selected time frame
  const trendData = getTimeFrameData(selectedTimeFrame);
  const seasonalData = getSeasonalData(selectedTimeFrame);

  // Handler for time frame changes
  const handleTimeFrameChange = (value: string) => {
    setSelectedTimeFrame(value);
  };

  // Filtered commodities based on filters
  const getFilteredCommodities = () => {
    return filteredCommodities.filter(item => {
      // Filter by search query
      if (searchQuery && !item.commodity.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Filter by category
      if (selectedCategory !== "All Categories" && item.category !== selectedCategory) {
        return false;
      }
      
      // Filter by location
      if (selectedLocation !== "All Locations" && item.location !== selectedLocation) {
        return false;
      }
      
      // Filter by price range
      if (item.price < priceRange[0] || item.price > priceRange[1]) {
        return false;
      }
      
      return true;
    });
  };

  return (
    <PageLayout>
     <div className="space-y-6">
      
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-2xl font-bold">Market Data & Analytics</h1>
      </div>
      
      <Tabs defaultValue="price-trends" className="w-full">
        <TabsList className="w-full justify-start mb-4 overflow-x-auto">
          <TabsTrigger value="price-trends">Price Trends</TabsTrigger>
          <TabsTrigger value="market-reports">Market Reports</TabsTrigger>
          <TabsTrigger value="compare">Commodities Comparison</TabsTrigger>
          <TabsTrigger value="market-news">Market News</TabsTrigger>
          <TabsTrigger value="alerts">Price Alerts</TabsTrigger>
          <TabsTrigger value="search">Advanced Search</TabsTrigger>
        </TabsList>
        
        {/* Price Trends Tab */}
        <TabsContent value="price-trends" className="space-y-6">
          <TimeFrameSelector 
            selectedTimeFrame={selectedTimeFrame} 
            onTimeFrameChange={handleTimeFrameChange}
          />
          
          <PriceTrendsChart 
            data={trendData}
            title="Commodity Price Trends"
            description="Historical price movements of major agricultural commodities"
          />
          
          <SeasonalTrendsChart 
            data={seasonalData}
            title="Seasonal Price Patterns" 
            description="Annual price patterns to identify seasonal trends"
          />
        </TabsContent>
        
        {/* Market Reports Tab */}
        <TabsContent value="market-reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Agricultural Market Reports</CardTitle>
              <CardDescription>
                Download detailed reports and analysis on agricultural commodities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded">
                        <FileText className="h-5 w-5 text-blue-700" />
                      </div>
                      <div>
                        <h3 className="font-medium text-base">{report.title}</h3>
                        <div className="flex items-center gap-6 mt-1">
                          <span className="text-xs text-gray-500">Published: {report.date}</span>
                          <span className="text-xs text-gray-500">Category: {report.category}</span>
                          <span className="text-xs text-gray-500">Size: {report.fileSize}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1.5">{report.description}</p>
                      </div>
                    </div>
                    <button className="mt-3 md:mt-0 px-3 py-1.5 border border-blue-500 text-blue-600 rounded flex items-center gap-1 text-sm hover:bg-blue-50">
                      <Download size={14} />
                      <span>Download</span>
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Current Crop Production Outlook</CardTitle>
              <CardDescription>
                Production estimates and price outlook for major agricultural commodities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Crop</TableHead>
                      <TableHead>Production Estimate</TableHead>
                      <TableHead>YoY Change</TableHead>
                      <TableHead>Price Outlook</TableHead>
                      <TableHead>Key Factor</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cropOutlook.map((crop, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{crop.crop}</TableCell>
                        <TableCell>{crop.production}</TableCell>
                        <TableCell className={crop.change.startsWith('+') ? 'text-green-600' : crop.change.startsWith('-') ? 'text-red-600' : 'text-amber-600'}>
                          {crop.change}
                        </TableCell>
                        <TableCell>{crop.priceOutlook}</TableCell>
                        <TableCell className="text-sm">{crop.keyFactor}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                <p>* Production estimates based on Ministry of Agriculture preliminary figures</p>
                <p>* Price outlook based on current market conditions and expected demand-supply dynamics</p>
                <p>* Last updated: May 5, 2025</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Commodities Comparison Tab */}
        <TabsContent value="compare" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Commodities Price Comparison</CardTitle>
              <CardDescription>Compare price movements across different agricultural commodities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={commoditiesComparisonData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="wheat" name="Wheat" fill="#8884d8" />
                    <Bar dataKey="rice" name="Rice" fill="#82ca9d" />
                    <Bar dataKey="maize" name="Maize" fill="#ffc658" />
                    <Bar dataKey="cotton" name="Cotton" fill="#ff8042" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Comparative Market Analysis</CardTitle>
              <CardDescription>Detailed comparison of key commodities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Commodity</TableHead>
                      <TableHead>Current Price</TableHead>
                      <TableHead>Monthly Change</TableHead>
                      <TableHead>Yearly Change</TableHead>
                      <TableHead>Production Trend</TableHead>
                      <TableHead>Demand Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Wheat</TableCell>
                      <TableCell>₹2,400/qtl</TableCell>
                      <TableCell className="text-green-600">+2.1%</TableCell>
                      <TableCell className="text-green-600">+8.3%</TableCell>
                      <TableCell className="text-green-600">Increasing</TableCell>
                      <TableCell className="text-green-600">Strong</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Rice</TableCell>
                      <TableCell>₹3,800/qtl</TableCell>
                      <TableCell className="text-green-600">+1.3%</TableCell>
                      <TableCell className="text-green-600">+5.6%</TableCell>
                      <TableCell className="text-amber-600">Stable</TableCell>
                      <TableCell className="text-green-600">Strong</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Maize</TableCell>
                      <TableCell>₹2,100/qtl</TableCell>
                      <TableCell className="text-green-600">+2.4%</TableCell>
                      <TableCell className="text-red-600">-1.2%</TableCell>
                      <TableCell className="text-green-600">Increasing</TableCell>
                      <TableCell className="text-amber-600">Moderate</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Cotton</TableCell>
                      <TableCell>₹6,050/qtl</TableCell>
                      <TableCell className="text-red-600">-0.8%</TableCell>
                      <TableCell className="text-red-600">-3.5%</TableCell>
                      <TableCell className="text-red-600">Decreasing</TableCell>
                      <TableCell className="text-red-600">Weak</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Market News Tab (renamed from Market Filters) */}
        <TabsContent value="market-news" className="space-y-6">
          {/* Market News & Updates moved from Price Trends tab */}
          <Card>
            <CardHeader>
              <CardTitle>Market News & Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                {marketNews.map((news, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-sm">{news.title}</h3>
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-xs",
                        news.impact === "positive" ? "bg-green-100 text-green-800" : 
                        "bg-red-100 text-red-800"
                      )}>
                        {news.impact === "positive" ? "Positive" : "Negative"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{news.summary}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex gap-1">
                        {news.categories.map((category, i) => (
                          <span key={i} className="bg-gray-100 text-gray-800 text-xs px-1.5 py-0.5 rounded">
                            {category}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        {news.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Market Analysis & Insights moved from Price Trends tab */}
          <Card>
            <CardHeader>
              <CardTitle>Market Analysis & Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium mb-2">Tur (Arhar) Market Outlook</h3>
                    <p className="text-sm text-gray-700 mb-2">
                      Prices are expected to remain under pressure in the short term due to increased acreage 
                      and favorable growing conditions. However, potential delays in monsoon could affect yield 
                      expectations and provide price support in the medium term.
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Short Term:</span>
                        <span className="text-xs text-red-600 ml-1">Bearish</span>
                      </div>
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Medium Term:</span>
                        <span className="text-xs text-green-600 ml-1">Neutral to Bullish</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Wheat Market Outlook</h3>
                    <p className="text-sm text-gray-700 mb-2">
                      Wheat prices are showing strength due to lower production estimates and increased export demand. 
                      The upcoming MSP announcement is expected to provide further support to prices.
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Short Term:</span>
                        <span className="text-xs text-green-600 ml-1">Bullish</span>
                      </div>
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Medium Term:</span>
                        <span className="text-xs text-green-600 ml-1">Bullish</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium mb-2">Soybean Market Outlook</h3>
                    <p className="text-sm text-gray-700 mb-2">
                      Soybean prices are expected to remain stable with a slight upward bias due to 
                      sustained demand from oil mills and limited global supply. Weather conditions in 
                      Brazil and Argentina will be key factors to watch.
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Short Term:</span>
                        <span className="text-xs text-green-600 ml-1">Neutral to Bullish</span>
                      </div>
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Medium Term:</span>
                        <span className="text-xs text-green-600 ml-1">Bullish</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Cotton Market Outlook</h3>
                    <p className="text-sm text-gray-700 mb-2">
                      Cotton prices are facing headwinds due to increased global production and lower demand 
                      from textile mills. The price trend is expected to remain weak in the short term, with 
                      potential stabilization in the medium term.
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Short Term:</span>
                        <span className="text-xs text-red-600 ml-1">Bearish</span>
                      </div>
                      <div className="bg-gray-100 px-2 py-1 rounded">
                        <span className="text-xs font-medium">Medium Term:</span>
                        <span className="text-xs text-amber-600 ml-1">Neutral</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Price Alerts Tab */}
        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Price Alerts</CardTitle>
              <CardDescription>Active price alerts for various commodities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Commodity</TableHead>
                      <TableHead>Alert Type</TableHead>
                      <TableHead>Threshold</TableHead>
                      <TableHead>Current Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {priceAlerts.map((alert) => (
                      <TableRow key={alert.id}>
                        <TableCell className="font-medium">{alert.commodity}</TableCell>
                        <TableCell>
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-xs",
                            alert.type === "Price Rise" ? "bg-green-100 text-green-800" : 
                            "bg-red-100 text-red-800"
                          )}>
                            {alert.type}
                          </span>
                        </TableCell>
                        <TableCell>{alert.threshold}</TableCell>
                        <TableCell>{alert.currentPrice}</TableCell>
                        <TableCell>
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-xs",
                            alert.status === "Active" ? "bg-blue-100 text-blue-800" : 
                            "bg-orange-100 text-orange-800"
                          )}>
                            {alert.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <button className="p-1 text-gray-500 hover:text-gray-700">
                            <span className="sr-only">Edit</span>
                            <FileText className="h-4 w-4" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Advanced Search Tab */}
        <TabsContent value="search" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Search</CardTitle>
              <CardDescription>Search for detailed market information across commodities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label htmlFor="adv-search" className="text-sm font-medium">Search Term</label>
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                      id="adv-search"
                      type="text"
                      className="w-full pl-8 pr-4 py-2 border rounded-md"
                      placeholder="Search commodities, markets, news..."
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="search-type" className="text-sm font-medium">Search Type</label>
                  <select
                    id="search-type"
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="all">All Data</option>
                    <option value="prices">Prices Only</option>
                    <option value="news">Market News</option>
                    <option value="reports">Reports</option>
                    <option value="analysis">Market Analysis</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="date-range" className="text-sm font-medium">Date Range</label>
                  <select
                    id="date-range"
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="today">Today</option>
                    <option value="yesterday">Yesterday</option>
                    <option value="last-week">Last Week</option>
                    <option value="last-month">Last Month</option>
                    <option value="last-year">Last Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button className="px-4 py-2 bg-blue-500 text-white rounded flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
              </div>
              
              <div className="mt-6 text-center space-y-4">
                <Search className="h-16 w-16 mx-auto text-gray-300" />
                <p className="text-gray-500">Enter search terms to find detailed market information</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
    </PageLayout>
  );
};

export default MarketIntelligence;
