
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface DealCalculatorProps {
  irr: string;
  tenure: number;
  maturityDate: string;
}

export const DealCalculator = ({ irr, tenure, maturityDate }: DealCalculatorProps) => {
  const [investAmount, setInvestAmount] = useState<string>("50,000");
  const [returns, setReturns] = useState<{ gross: string; net: string; tds: string; projectedData: any[] }>({
    gross: "₹ 0",
    net: "₹ 0",
    tds: "₹ 0",
    projectedData: []
  });

  // Calculate returns based on investment amount
  useEffect(() => {
    const numericAmount = parseInt(investAmount.replace(/[^0-9]/g, ""), 10);
    if (isNaN(numericAmount)) {
      setReturns({ gross: "₹ 0", net: "₹ 0", tds: "₹ 0", projectedData: [] });
      return;
    }
    
    const rateDecimal = parseFloat(irr.replace("%", "")) / 100;
    const daysDecimal = tenure / 365;
    const grossReturn = Math.round(numericAmount * rateDecimal * daysDecimal);
    const tds = Math.round(grossReturn * 0.10); // 10% TDS
    const netReturn = grossReturn - tds;
    
    // Generate data for chart
    const projectedData = [];
    const dailyRate = rateDecimal / 365;
    for (let day = 0; day <= tenure; day += Math.max(1, Math.floor(tenure / 10))) {
      // Calculate compound interest for each day
      const value = Math.round(numericAmount * (1 + (dailyRate * day)));
      projectedData.push({
        day: day,
        value: value
      });
    }
    // Ensure we include the final day
    if (projectedData[projectedData.length - 1].day !== tenure) {
      projectedData.push({
        day: tenure,
        value: Math.round(numericAmount * (1 + (dailyRate * tenure)))
      });
    }
    
    setReturns({
      gross: `₹ ${grossReturn.toLocaleString('en-IN')}`,
      net: `₹ ${netReturn.toLocaleString('en-IN')}`,
      tds: `₹ ${tds.toLocaleString('en-IN')}`,
      projectedData
    });
  }, [investAmount, irr, tenure]);

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Remove non-numeric characters and format with commas
    const numericValue = value.replace(/[^0-9]/g, "");
    if (numericValue === "") {
      setInvestAmount("");
      return;
    }
    const formattedValue = parseInt(numericValue, 10).toLocaleString('en-IN');
    setInvestAmount(formattedValue);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border rounded-md shadow-sm">
          <p className="text-xs">Day: {payload[0].payload.day}</p>
          <p className="text-xs font-medium">Value: ₹{payload[0].value.toLocaleString('en-IN')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Returns Calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label htmlFor="invest-amount" className="text-sm font-medium">I want to invest</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-sm font-medium">₹</span>
              <Input 
                id="invest-amount" 
                className="pl-7" 
                value={investAmount}
                onChange={handleAmountChange}
              />
            </div>
          </div>
          
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={returns.projectedData}
                margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="day" 
                  tick={{ fontSize: 10 }} 
                  tickFormatter={(value) => `${value}d`}
                  axisLine={{ stroke: '#E5E7EB' }}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 10 }}
                  tickFormatter={(value) => `₹${(value / 1000)}K`} 
                  axisLine={{ stroke: '#E5E7EB' }}
                  tickLine={false}
                  domain={['dataMin', 'dataMax']}
                  width={40}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#8884d8" 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">IRR</p>
              <p className="font-semibold">{irr}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tenure</p>
              <p className="font-semibold">{tenure} days</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Gross Return</p>
              <p className="font-semibold text-green-600">{returns.gross}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Net Return</p>
              <p className="font-semibold text-green-600">{returns.net}</p>
            </div>
          </div>
          
          <div>
            <p className="text-xs text-muted-foreground">TDS (10%): {returns.tds}</p>
            <p className="text-xs text-muted-foreground">Payout Date: {formatDate(maturityDate)}</p>
          </div>
          
          <Button className="w-full">Invest Now</Button>
        </div>
      </CardContent>
    </Card>
  );
};
