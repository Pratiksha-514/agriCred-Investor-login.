
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RiskBadge from "@/components/ui/RiskBadge";
import { TrendingUp } from "lucide-react";

type CommodityInfoProps = {
  name: string;
  description: string;
  lastPrice: string;
  msp: string;
  expectedArrival: string;
  areaSown: string;
  priceVolatility: {
    value: number;
    level: "low" | "moderate" | "medium-high" | "high";
  };
  mandis: string[];
  priceSimulation: {
    low: {
      probability: string;
      price: string;
    };
    medium: {
      probability: string;
      price: string;
    };
    high: {
      probability: string;
      price: string;
    };
  };
  insight: string;
};

export default function CommodityInfo({
  name,
  description,
  lastPrice,
  msp,
  expectedArrival,
  areaSown,
  priceVolatility,
  mandis,
  priceSimulation,
  insight,
}: CommodityInfoProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">
          🌾 Commodity: Soyabean
        </CardTitle>
        <p className="text-sm text-gray-500">Used for protein and oil mill Production.</p>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Commodity Analytics</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Last 3-M Avg Price (Mandis)</p>
                <p className="text-sm">{lastPrice}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">MSP for 2025</p>
                <p className="text-sm">{msp}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Expected Arrival (Region)</p>
                <p className="text-sm">{expectedArrival}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Area Sown (Maharashtra)</p>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm">{areaSown}</span>
                </div>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Price Volatility Index</p>
                <div className="flex items-center">
                  <span className="text-sm mr-2">{priceVolatility.value}</span>
                  <RiskBadge level={priceVolatility.level} />
                </div>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Mandis Covered</p>
                <p className="text-sm">{mandis.join(", ")}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Predictive Price Simulation (June–July)</h3>
            <div className="bg-gray-50 p-3 rounded-md">
              <p className="text-xs mb-2">Monte Carlo Model:</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Below ₹5,800</span>
                    <span className="font-medium">{priceSimulation.low.probability}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: "20%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>₹5,800 - ₹6,200</span>
                    <span className="font-medium">{priceSimulation.medium.probability}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Above ₹6,200</span>
                    <span className="font-medium">{priceSimulation.high.probability}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "15%" }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800">
                <span className="text-blue-500 font-medium">💡 Insight:</span> {insight}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
