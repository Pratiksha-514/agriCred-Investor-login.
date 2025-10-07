
import { cn } from "@/lib/utils";

interface Deal {
  id: string;
  entity: string;
  irr: string;
  tenure: string;
  status: "onTrack" | "delayed" | "defaulted";
}

interface RecentDealsProps {
  deals: Deal[];
}

export const RecentDeals = ({ deals }: RecentDealsProps) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
      <h3 className="font-medium mb-4">Last 5 Deals Invested</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b">
              <th className="px-2 py-3 text-left font-medium">Deal ID</th>
              <th className="px-2 py-3 text-left font-medium">Entity</th>
              <th className="px-2 py-3 text-left font-medium">IRR</th>
              <th className="px-2 py-3 text-left font-medium">Tenure</th>
              <th className="px-2 py-3 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {deals.map((deal) => (
              <tr key={deal.id} className="border-b last:border-0 hover:bg-muted/50">
                <td className="px-2 py-3 font-medium">{deal.id}</td>
                <td className="px-2 py-3">{deal.entity}</td>
                <td className="px-2 py-3">{deal.irr}</td>
                <td className="px-2 py-3">{deal.tenure}</td>
                <td className="px-2 py-3">
                  <span className={cn(
                    "status-badge",
                    `status-${deal.status}`
                  )}>
                    {deal.status === "onTrack" ? "On Track" : 
                     deal.status === "delayed" ? "Delayed" : "Defaulted"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
