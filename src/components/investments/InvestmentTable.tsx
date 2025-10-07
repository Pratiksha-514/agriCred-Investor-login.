
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useNavigate } from 'react-router-dom';

interface Investment {
  id: string;
  entity: string;
  amount: string;
  irr: string;
  tenure: string;
  maturity: string;
  status: "onTrack" | "delayed" | "defaulted";
  paymentSchedule: { date: string; amount: string }[];
  buyerUpdates?: string;
  verificationLogs?: string[];
}

interface InvestmentTableProps {
  investments: Investment[];
  title: string;
  dealId: string;
  id: string;
  entity: string;
  amount: string;
  irr: string;
  tenure: string;
  maturity: string;
  status: "onTrack" | "delayed" | "defaulted";
  paymentSchedule: { date: string; amount: string }[];
  buyerUpdates?: string;
  verificationLogs?: string[];
}

export const InvestmentTable = ({dealId, investments, title }: InvestmentTableProps) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const navigate = useNavigate();
  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
      <h3 className="font-medium mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b">
              <th className="px-3 py-3 text-left font-medium">{dealId}</th>
              <th className="px-3 py-3 text-left font-medium">Entity</th>
              <th className="px-3 py-3 text-left font-medium">Invested</th>
              <th className="px-3 py-3 text-left font-medium">IRR</th>
              <th className="px-3 py-3 text-left font-medium">Tenure</th>
              <th className="px-3 py-3 text-left font-medium">Maturity</th>
              <th className="px-3 py-3 text-left font-medium">Status</th>
              <th className="px-3 py-3 text-left font-medium"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {investments.map((investment) => (
              <>
                <tr key={investment.id} className="border-b hover:bg-muted/50">
                  <td className="px-3 py-3 font-medium">{investment.id}</td>
                  <td className="px-3 py-3">{investment.entity}</td>
                  <td className="px-3 py-3">{investment.amount}</td>
                  <td className="px-3 py-3">{investment.irr}</td>
                  <td className="px-3 py-3">{investment.tenure}</td>
                  <td className="px-3 py-3">{investment.maturity}</td>
                  <td className="px-3 py-3">
                    <span className={cn(
                      "status-badge",
                      `status-${investment.status}`
                    )}>
                      {investment.status === "onTrack" ? "On Track" : 
                       investment.status === "delayed" ? "Delayed" : "Defaulted"}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                  <Button 
          variant="outline" 
          size="sm"
          onClick={() => navigate(`/deal/${investment.id}`)}
          className="text-emerald-600 hover:bg-emerald-50"
        >
          View Details
        </Button>
                  </td>
                </tr>
                {expandedId === investment.id && (
                  <tr className="bg-muted/30">
                    <td colSpan={8} className="px-4 py-3">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h4 className="text-sm font-medium mb-2">Payment Schedule</h4>
                          <div className="space-y-2">
                            {investment.paymentSchedule.map((payment, index) => (
                              <div key={index} className="flex justify-between text-sm">
                                <span>{payment.date}</span>
                                <span className="font-medium">{payment.amount}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {investment.buyerUpdates && (
                          <div>
                            <h4 className="text-sm font-medium mb-2">Buyer Party Update</h4>
                            <p className="text-sm">{investment.buyerUpdates}</p>
                          </div>
                        )}
                        
                        {investment.verificationLogs && (
                          <div>
                            <h4 className="text-sm font-medium mb-2">Verification Logs</h4>
                            <div className="space-y-1">
                              {investment.verificationLogs.map((log, index) => (
                                <p key={index} className="text-xs">{log}</p>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
