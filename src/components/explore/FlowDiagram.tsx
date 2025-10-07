
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const FlowDiagram = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Funds Flow</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative py-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-between">
            {["Investor", "AgriCred Escrow", "Borrower", "Repayment", "Investor Return"].map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="bg-white border border-primary rounded-full h-10 w-10 flex items-center justify-center z-10">
                  <span className="text-xs font-medium">{index + 1}</span>
                </div>
                <span className="mt-2 text-xs text-center max-w-[80px]">{step}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 p-4 border rounded-md bg-gray-50 text-sm">
          <p className="mb-2 font-medium">How it works:</p>
          <ol className="list-decimal pl-5 space-y-1 text-xs">
            <li>You invest in this opportunity through the AgriCred platform</li>
            <li>Funds are held in secure escrow until deal confirmation</li>
            <li>The borrower receives funds for their agricultural financing needs</li>
            <li>At maturity, the borrower (or buyer) repays principal + interest</li>
            <li>You receive your investment plus returns directly to your wallet</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
};
