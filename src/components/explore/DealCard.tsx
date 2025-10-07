import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  CheckCircle, 
  Clock,
  FileText 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useParams } from "react-router-dom";
// const { dealId } = string;
const dealData = {
  // id: dealId || "INV-9482",
  name: "ABC Mill",
  rating: "AAA",
  type: "Invoice Discounting",
  investors: 156,
  progress: 75,
  invested: "₹3.75 Cr",
  remaining: "₹1.25 Cr",
  totalInvestment: "₹5 Cr",
  billsAgainst: "₹5.6 Cr",
  billsDue: "4 months",
  overview: "ABC Mill is a leading textile manufacturing company with over 20 years of operational history. The company specializes in cotton processing and yarn production.",
  krishiScore: 950,
  maxCreditLine: "₹21,00,000",
  industry: "Textile Manufacturing",
  yearsInOperation: "20+ years",
  annualRevenue: "₹50 Cr+",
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
  ]
};


interface DealCardProps {
  id: string;
  entityName: string;
  verified: boolean;
  loanType: "invoice" | "warehouse";
  amount: string;
  tenure: number;
  irr: string;
  maturityDate: string;
  riskTier: 1 | 2 | 3;
  creditScore: number;
  docsAvailable: string[];
  onInvest: () => void;
}

export const DealCard = ({
  id,
  entityName,
  verified,
  loanType,
  amount,
  tenure,
  irr,
  maturityDate,
  riskTier,
  creditScore,
  docsAvailable,
  onInvest,
}: DealCardProps) => {
  return (
    <div className="deal-card">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-medium">{entityName}</h3>
          {verified && (
            <div className="verified-badge mt-1">
              <CheckCircle className="w-3 h-3 mr-1" />
              Verified
            </div>
          )}
        </div>
        <div className={cn(
          "loan-type-badge",
          `loan-type-${loanType}`
        )}>
          {loanType === "invoice" ? "Invoice" : "Warehouse"}
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center">
            <FileText className="w-4 h-4 mr-1.5" />
            Amount
          </span>
          <span className="font-medium">{amount}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center">
            <Clock className="w-4 h-4 mr-1.5" />
            Tenure
          </span>
          <span className="font-medium">{tenure} days</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center">
            <Clock className="w-4 h-4 mr-1.5" />
            IRR
          </span>
          <span className="font-medium">{irr}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center">
            <Calendar className="w-4 h-4 mr-1.5" />
            Maturity
          </span>
          <span className="font-medium">{maturityDate}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "tier-badge",
          `tier-${riskTier}`
        )}>
          Tier {riskTier}
        </div>
        <div className="text-xs">
          Credit Score: <span className="font-semibold">{creditScore}/1000</span>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2 overflow-hidden">
          <div className="bg-primary h-full" style={{ width: `${dealData.progress}%` }}></div>
      </div>
      
      <div className="mb-4">
        <div className="text-xs text-muted-foreground mb-1.5">Docs Available:</div>
        <div className="flex flex-wrap gap-1">
          {docsAvailable.map((doc) => (
            <Badge key={doc} variant="outline" className="text-[10px] h-5">
              {doc}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          size="sm"
          asChild
        >
          <Link to={`/deals/${id}`}>View Details</Link>
        </Button>
        <Button size="sm" onClick={onInvest}>
          Invest Now
        </Button>
      </div>
    </div>
  );
};
