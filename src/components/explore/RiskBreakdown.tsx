
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer,
  Tooltip
} from "recharts";

interface RiskBreakdownProps {
  riskScore: string;
  riskBreakdown: {
    payerFinancial: string;
    legalStructure: string;
    recoveryRights: string;
    commodityRisk: string;
    defaultHistory: string;
  };
}

export const RiskBreakdown = ({ riskScore, riskBreakdown }: RiskBreakdownProps) => {
  // Convert letter grades to numeric scores for visualization
  const letterToScore = (letter: string): number => {
    switch(letter) {
      case 'A+': return 95;
      case 'A': return 90;
      case 'A-': return 85;
      case 'B+': return 80;
      case 'B': return 75;
      case 'B-': return 70;
      case 'C+': return 65;
      case 'C': return 60;
      case 'C-': return 55;
      case 'D+': return 50;
      case 'D': return 45;
      case 'D-': return 40;
      case 'F': return 30;
      default: return 70;
    }
  };

  const radarData = [
    { subject: 'Payer Financial', A: letterToScore(riskBreakdown.payerFinancial), fullMark: 100 },
    { subject: 'Legal Structure', A: letterToScore(riskBreakdown.legalStructure), fullMark: 100 },
    { subject: 'Recovery Rights', A: letterToScore(riskBreakdown.recoveryRights), fullMark: 100 },
    { subject: 'Commodity Risk', A: letterToScore(riskBreakdown.commodityRisk), fullMark: 100 },
    { subject: 'Default History', A: letterToScore(riskBreakdown.defaultHistory), fullMark: 100 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Credit Rating Model Explanation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3">Score Factors</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm">
                  <span>Entity Financials (25%)</span>
                  <span className="font-medium">{riskBreakdown.payerFinancial}</span>
                </div>
                <Progress value={letterToScore(riskBreakdown.payerFinancial)} className="h-2 mt-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>Invoice Quality (25%)</span>
                  <span className="font-medium">{riskBreakdown.legalStructure}</span>
                </div>
                <Progress value={letterToScore(riskBreakdown.legalStructure)} className="h-2 mt-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>Repayment History (30%)</span>
                  <span className="font-medium">{riskBreakdown.recoveryRights}</span>
                </div>
                <Progress value={letterToScore(riskBreakdown.recoveryRights)} className="h-2 mt-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>Repayment Party Rating (15%)</span>
                  <span className="font-medium">{riskBreakdown.commodityRisk}</span>
                </div>
                <Progress value={letterToScore(riskBreakdown.commodityRisk)} className="h-2 mt-1" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span>Fraud Triggers (5%)</span>
                  <span className="font-medium">{riskBreakdown.defaultHistory}</span>
                </div>
                <Progress value={letterToScore(riskBreakdown.defaultHistory)} className="h-2 mt-1" />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Risk Radar</h4>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid strokeDasharray="3 3" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                  <Radar
                    name="Risk Score"
                    dataKey="A"
                    stroke="#10B981"
                    fill="#10B981"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-center">
              <div className="inline-block bg-white border rounded-lg p-2 shadow-sm">
                <div className="text-sm font-medium">Overall Risk Score</div>
                <div className="text-2xl font-bold text-green-600">{riskScore}</div>
                <div className="text-xs text-muted-foreground">
                  {riskScore.includes("A") ? "Low Risk" : 
                   riskScore.includes("B") ? "Moderate Risk" : "High Risk"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
