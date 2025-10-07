
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import RiskBadge from "@/components/ui/RiskBadge";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type TraderInfoProps = {
  name: string;
  location: string;
  since: string;
  verified: boolean;
  legalType: string;
  contactPerson: string;
  totalLoans: string;
  defaultRate: string;
  averageDelay: string;
  riskScore: number;
  creditTier: string;
  invoicesFunded: number;
  activeDeals: number;
};

export function TraderInfo({
  name,
  location,
  since,
  verified,
  legalType,
  contactPerson,
  totalLoans,
  defaultRate,
  averageDelay,
  riskScore,
  creditTier,
  invoicesFunded,
  activeDeals,
}: TraderInfoProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center justify-between">
          <span>🏢 Enterprise (Trader): {name}</span>
          {verified && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              ✓ Verified
            </span>
          )}
        </CardTitle>
        <p className="text-sm text-gray-500">📍 {location} | Trader since {since} | GST & PAN Verified</p>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Entity Profile</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Legal Type</p>
                <p className="text-sm">{legalType}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Contact Person</p>
                <p className="text-sm">{contactPerson}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Total Loans Availed</p>
                <p className="text-sm">{totalLoans}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Default Rate</p>
                <p className="text-sm">{defaultRate}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Average Delay</p>
                <p className="text-sm">{averageDelay}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Trader-Specific Metrics</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Entity Risk Score</p>
                <div className="flex items-center">
                  <Progress 
                    value={riskScore} 
                    className={cn(
                      "h-2 mr-2 w-20", 
                      riskScore >= 70 ? "bg-green-500" :
                      riskScore >= 50 ? "bg-yellow-500" :
                      riskScore >= 30 ? "bg-orange-500" : "bg-red-500"
                    )}
                  />
                  <span className="text-sm">{riskScore}/100</span>
                  <span className="ml-2">
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Entity Credit Tier</p>
                <p className="text-sm">{creditTier}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Invoices Funded via AgriCred</p>
                <p className="text-sm">{invoicesFunded}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Active Deals Now</p>
                <p className="text-sm">{activeDeals}</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="text-xs font-medium mb-2">Repayment Pattern</h4>
              <div className="flex gap-2">
                <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-green-500"
                    style={{ width: "67%" }}
                  ></div>
                  <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">67% On time</span>
                </div>
                <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-yellow-500"
                    style={{ width: "25%" }}
                  ></div>
                  <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">25% &lt;5 days</span>
                </div>
                <div className="flex-1 bg-gray-100 h-4 rounded-sm relative overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-red-500"
                    style={{ width: "8%" }}
                  ></div>
                  <span className="absolute inset-0 text-[10px] text-white flex items-center justify-center">8% &gt;5 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

type MillInfoProps = {
  name: string;
  location: string;
  verifiedStatus: string;
  entityType: string;
  mandateAgreement: boolean;
  operationalSince: string;
  tradedVolume: string;
  linkedTraders: number;
  lastPayments: {
    early: number;
    onTime: number;
    delayed: number;
  };
  avgDelayTrend: string;
  delayIncrease: string;
};

export function MillInfo({
  name,
  location,
  verifiedStatus,
  entityType,
  mandateAgreement,
  operationalSince,
  tradedVolume,
  linkedTraders,
  lastPayments,
  avgDelayTrend,
  delayIncrease,
}: MillInfoProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center justify-between">
          <span>🏭 Mill (Buyer): {name}</span>
          {verifiedStatus && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              ✓ {verifiedStatus}
            </span>
          )}
        </CardTitle>
        <p className="text-sm text-gray-500">📍 {location} | Verified Buyer (Grade A)</p>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Mill Profile</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Registered Entity</p>
                <p className="text-sm">{entityType}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Verified Mandate Agreement</p>
                <p className="text-sm">{mandateAgreement ? "✅ Yes" : "❌ No"}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Operational Since</p>
                <p className="text-sm">{operationalSince}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Mill Transaction Insights</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Total Traded Volume</p>
                <p className="text-sm">{tradedVolume}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">No. of Traders Linked</p>
                <p className="text-sm">{linkedTraders}</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Last 5 Payments</p>
                <p className="text-sm">
                  {lastPayments.early} Early, {lastPayments.onTime} On Time, {lastPayments.delayed} Delayed
                </p>
              </div>
              <div className="grid grid-cols-2">
                <p className="text-sm text-gray-500">Avg Delay Trend</p>
                <div className="flex items-center">
                  <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm">{avgDelayTrend}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
          <p className="text-sm flex items-center text-amber-800">
            <span className="text-amber-500 mr-2">⚠️</span>
            Mill Warning Signal: Increase in delayed payments by {delayIncrease} this quarter.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
