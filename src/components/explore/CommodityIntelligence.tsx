
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface CommodityIntelligenceProps {
  commodityInfo: {
    name: string;
    mandisRate: string;
    invoiceRate: string;
    warehouse: string;
    quantity: string;
    volatility: string;
  };
}

export const CommodityIntelligence = ({ commodityInfo }: CommodityIntelligenceProps) => {
  const [activeTab, setActiveTab] = useState("price");
  
  // Sample price trend data for last 30 days
  const priceData = Array.from({ length: 30 }, (_, i) => {
    // Generate realistic looking price data with some fluctuation
    const basePrice = parseFloat(commodityInfo.mandisRate.replace(/[^\d.]/g, ''));
    const fluctuation = Math.sin(i / 5) * 1.5;
    const trendUpward = i / 120; // slight upward trend
    const price = basePrice + fluctuation + trendUpward;
    
    return {
      day: i + 1,
      price: parseFloat(price.toFixed(2))
    };
  });
  
  // Sample demand forecast data
  const demandData = [
    { month: "Jun", demand: 75 },
    { month: "Jul", demand: 82 },
    { month: "Aug", demand: 90 },
    { month: "Sep", demand: 86 },
    { month: "Oct", demand: 79 },
    { month: "Nov", demand: 74 },
  ];
  
  // Sample weather impact data
  const weatherData = [
    { factor: "Rainfall", impact: 65 },
    { factor: "Temperature", impact: 40 },
    { factor: "Pests", impact: 25 },
    { factor: "Soil Health", impact: 80 },
  ];
  
  // Helper function to determine badge color based on volatility
  const getVolatilityColor = (volatility: string) => {
    switch (volatility.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800";
      case "medium":
      case "moderate":
        return "bg-amber-100 text-amber-800";
      case "high":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Commodity Intelligence</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-sm text-muted-foreground">Commodity</p>
              <p className="font-semibold">{commodityInfo.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quantity</p>
              <p className="font-semibold">{commodityInfo.quantity}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Mandis Rate</p>
              <p className="font-semibold">{commodityInfo.mandisRate}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Invoice Rate</p>
              <p className="font-semibold">{commodityInfo.invoiceRate}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Warehouse</p>
              <p className="font-semibold">{commodityInfo.warehouse}</p>
            </div>
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground mb-1">Volatility</p>
            <Badge className={getVolatilityColor(commodityInfo.volatility)}>
              {commodityInfo.volatility} Risk
            </Badge>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 mb-2">
              <TabsTrigger value="price">Price Trend</TabsTrigger>
              <TabsTrigger value="demand">Demand Forecast</TabsTrigger>
              <TabsTrigger value="weather">Weather Impact</TabsTrigger>
            </TabsList>
            
            <TabsContent value="price" className="mt-0">
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={priceData}
                    margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="day"
                      tick={{ fontSize: 10 }}
                      tickFormatter={(value) => value % 5 === 1 ? `D${value}` : ''}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }} 
                      domain={['auto', 'auto']} 
                      width={40}
                    />
                    <Tooltip
                      formatter={(value) => [`₹${value}`, "Price"]}
                      labelFormatter={(value) => `Day ${value}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#8884d8"
                      activeDot={{ r: 6 }}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-xs text-muted-foreground text-center">
                Last 30 days price trend at local mandis
              </div>
            </TabsContent>
            
            <TabsContent value="demand" className="mt-0">
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={demandData}
                    margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="month"
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      domain={[0, 100]} 
                      width={40}
                    />
                    <Tooltip
                      formatter={(value) => [`${value}%`, "Demand Index"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="demand"
                      stroke="#4CAF50"
                      activeDot={{ r: 6 }}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-xs text-muted-foreground text-center">
                6-month demand forecast based on market analysis
              </div>
            </TabsContent>
            
            <TabsContent value="weather" className="mt-0">
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={weatherData}
                    margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="factor"
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      domain={[0, 100]} 
                      width={40}
                    />
                    <Tooltip
                      formatter={(value) => [`${value}%`, "Impact Level"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="impact"
                      stroke="#FF9800"
                      activeDot={{ r: 6 }}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-xs text-muted-foreground text-center">
                Climate factors impact on crop quality and yield
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  );
};
