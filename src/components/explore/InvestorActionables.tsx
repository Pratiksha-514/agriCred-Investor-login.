
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartBar, Download, FileText } from "lucide-react";

type InvestorActionablesProps = {
  aiRecommendation: string;
  diversificationSuggestion: string;
};

export default function InvestorActionables({ 
  aiRecommendation, 
  diversificationSuggestion 
}: InvestorActionablesProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">
          🔍 Investor Actionables
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h3 className="text-sm font-medium flex items-center mb-2">
              <span className="mr-2">🧠</span> AI Recommendation
            </h3>
            <p className="text-sm text-blue-800">{aiRecommendation}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium flex items-center mb-2">
              <span className="mr-2">💡</span> Suggested Diversification
            </h3>
            <p className="text-sm text-gray-700 mb-4">{diversificationSuggestion}</p>
            
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="flex items-center">
                <Download className="mr-2 h-4 w-4" />
                Download Full Risk Report
              </Button>
              <Button variant="outline" className="flex items-center">
                <ChartBar className="mr-2 h-4 w-4" />
                Run Exposure Simulator
              </Button>
              <Button variant="outline" className="flex items-center">
                <FileText className="mr-2 h-4 w-4" />
                Backtest Historical Model
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
