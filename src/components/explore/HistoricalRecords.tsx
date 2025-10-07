
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type HistoricalDeal = {
  dealId: string;
  amount: string;
  repayment: string;
  delay: string;
  riskTier: string;
  isHighRisk?: boolean;
};

type CommodityTrend = {
  season: string;
  priceTrend: string;
  delaySpike: string;
  volumeSpike: string;
};

type HistoricalRecordsProps = {
  traderDeals: HistoricalDeal[];
  commodityTrends: CommodityTrend[];
};

export default function HistoricalRecords({ traderDeals, commodityTrends }: HistoricalRecordsProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">
          📚 Historical Records & Performance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-3">1. Past Deals by Trader</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Deal ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Repayment</TableHead>
                    <TableHead>Delay</TableHead>
                    <TableHead>Risk Tier</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {traderDeals.map((deal) => (
                    <TableRow key={deal.dealId}>
                      <TableCell>{deal.dealId}</TableCell>
                      <TableCell>{deal.amount}</TableCell>
                      <TableCell>{deal.repayment}</TableCell>
                      <TableCell>{deal.delay === "—" ? deal.delay : `${deal.delay}`}</TableCell>
                      <TableCell>
                        {deal.isHighRisk ? (
                          <div className="flex items-center">
                            {deal.riskTier}
                            <span className="ml-1 text-red-500">🔴</span>
                          </div>
                        ) : (
                          deal.riskTier
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">2. Commodity-Level Trends (Tur – Arhar)</h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Season</TableHead>
                    <TableHead>Price Trend</TableHead>
                    <TableHead>Delay Spike</TableHead>
                    <TableHead>Volume Spike</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {commodityTrends.map((trend) => (
                    <TableRow key={trend.season}>
                      <TableCell>{trend.season}</TableCell>
                      <TableCell>{trend.priceTrend}</TableCell>
                      <TableCell>{trend.delaySpike}</TableCell>
                      <TableCell>{trend.volumeSpike}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
