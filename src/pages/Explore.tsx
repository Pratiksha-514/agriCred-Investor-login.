import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { DealCard } from "@/components/explore/DealCard";
import { DealFilters } from "@/components/explore/DealFilters";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ChevronDown } from "lucide-react";

const Explore = () => {
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  // Sample deal data
  const deals = [
    {
      id: "INV-9482",
      entityName: "Shree Agro Mills",
      verified: true,
      loanType: "invoice" as const,
      amount: "₹ 4,50,000",
      tenure: 90,
      irr: "13.9%",
      maturityDate: "25 Jul 2025",
      riskTier: 2 as const,
      creditScore: 950,
      docsAvailable: ["Invoice", "KYC", "Buyer Consent"],
    },
    {
      id: "INV-9481",
      entityName: "Green Harvest Traders",
      verified: true,
      loanType: "warehouse" as const,
      amount: "₹ 2,25,000",
      tenure: 45,
      irr: "12.5%",
      maturityDate: "10 Jul 2025",
      riskTier: 1 as const,
      creditScore: 820,
      docsAvailable: ["WR", "KYC", "Storage Receipt"],
    },
    {
      id: "INV-9480",
      entityName: "Kisan Vikas FPO",
      verified: false,
      loanType: "invoice" as const,
      amount: "₹ 3,75,000",
      tenure: 60,
      irr: "14.2%",
      maturityDate: "15 Aug 2025",
      riskTier: 2 as const,
      creditScore: 705,
      docsAvailable: ["Invoice", "KYC"],
    },
    {
      id: "INV-9479",
      entityName: "Farmer Collective Group",
      verified: true,
      loanType: "invoice" as const,
      amount: "₹ 1,80,000",
      tenure: 30,
      irr: "11.8%",
      maturityDate: "05 Jul 2025",
      riskTier: 1 as const,
      creditScore: 790,
      docsAvailable: ["Invoice", "KYC", "Buyer Consent"],
    },
    {
      id: "INV-9478",
      entityName: "Eastern Rice Suppliers",
      verified: true,
      loanType: "warehouse" as const,
      amount: "₹ 5,25,000",
      tenure: 120,
      irr: "15.3%",
      maturityDate: "30 Sep 2025",
      riskTier: 3 as const,
      creditScore: 650,
      docsAvailable: ["WR", "KYC", "Storage Receipt"],
    },
    {
      id: "INV-9477",
      entityName: "Progressive Farmers Union",
      verified: false,
      loanType: "invoice" as const,
      amount: "₹ 2,70,000",
      tenure: 75,
      irr: "13.5%",
      maturityDate: "20 Aug 2025",
      riskTier: 2 as const,
      creditScore: 715,
      docsAvailable: ["Invoice", "KYC"],
    },
    {
      id: "INV-9476",
      entityName: "Agro Processing Ltd",
      verified: true,
      loanType: "warehouse" as const,
      amount: "₹ 4,10,000",
      tenure: 60,
      irr: "12.9%",
      maturityDate: "10 Aug 2025",
      riskTier: 1 as const,
      creditScore: 810,
      docsAvailable: ["WR", "KYC", "Storage Receipt"],
    },
    {
      id: "INV-9475",
      entityName: "Rural Traders Association",
      verified: true,
      loanType: "invoice" as const,
      amount: "₹ 3,50,000",
      tenure: 90,
      irr: "14.5%",
      maturityDate: "25 Aug 2025",
      riskTier: 2 as const,
      creditScore: 725,
      docsAvailable: ["Invoice", "KYC", "Buyer Consent"],
    },
  ];

  const handleInvest = (id: string) => {
    // For demo purposes, just show a toast success message
    toast.success("Investment submitted successfully", {
      description: `You have invested ₹${investmentAmount} in deal ${id}`,
    });
    setInvestmentAmount("");
  };

  return (
    <PageLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Explore Deals</h1>
        <p className="text-muted-foreground">
          Browse and invest in available agricultural financing deals
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <DealFilters />
        </div>

        <div className="lg:col-span-2">
          <div className="grid grid-cols gap-4">
            {deals.map((deal) => (
              <DealCard
                key={deal.id}
                {...deal}
                onInvest={() => handleInvest(deal.id)}
              />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-sm">
      <div 
        className="flex justify-between items-center cursor-pointer" 
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="font-medium text-lg">ℹ️ AgriCred Terminology</h3>
        <ChevronDown className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </div>
      
      {isExpanded && (
        <div className="mt-4 text-sm space-y-4">
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">Invoice Discounting</h4>
            <p className="text-agricred-gray-600">
              Credit against unpaid invoices from verified buyers. Investors fund the invoice at a discount and earn returns once the buyer repays.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">Key Entities Involved</h4>
            <ul className="space-y-2">
              <li>
                <span className="font-medium">Seller (Borrower):</span>
                <p className="text-agricred-gray-600">
                  Can be an FPO, individual farmer, or agri-trader who has delivered goods (e.g., produce) and raised an invoice.
                </p>
              </li>
              <li>
                <span className="font-medium">Buyer (Debtor):</span>
                <p className="text-agricred-gray-600">
                  A verified institutional buyer (e.g., sugar mill, cotton mill, food processor) with a strong repayment track record who will repay the invoice on maturity.
                </p>
              </li>
              <li>
                <span className="font-medium">Investor (You):</span>
                <p className="text-agricred-gray-600">
                  Funds the invoice at a discount. Earns returns once the buyer repays.
                </p>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">💰 Return on Investment (ROI)</h4>
            <p className="text-agricred-gray-600">
              The annualized rate of return you earn on your investment. For example, a 14% ROI on a 90-day investment is calculated proportionally for the actual holding period.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">⏱ Tenure</h4>
            <p className="text-agricred-gray-600">
              Duration until the buyer is expected to repay the invoice (typically 30 to 180 days).
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">🧮 Projected Return</h4>
            <p className="text-agricred-gray-600">
              Estimated payout on your minimum investment amount, inclusive of principal + interest, net of platform fees.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">🏢 FPO (Farmer Producer Organization)</h4>
            <p className="text-agricred-gray-600">
              A collective of farmers who pool resources and market produce together. FPOs often invoice large buyers and are verified for financial reliability.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">🧍‍🌾 Farmer (Individual)</h4>
            <p className="text-agricred-gray-600">
              Smallholder farmer who sells directly to mills or aggregators. AgriCred vets their transaction history and buyer invoices before listing.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-agricred-gray-800 mb-1">🧑🏽‍💼 Aggregator / Trader</h4>
            <p className="text-agricred-gray-600">
              Entities who source produce from multiple farmers and supply to buyers. They raise invoices and offer them on AgriCred for early payment.
            </p>
          </div>
        </div>
      )}
    </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Explore;
