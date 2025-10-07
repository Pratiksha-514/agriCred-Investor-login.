
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell 
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, Plus, ArrowDown } from "lucide-react";

// Wallet activity types
type ActivityType = "add" | "withdraw" | "investment" | "return" | "refund";
type ActivityStatus = "success" | "processing" | "failed";

interface WalletActivity {
  id: string;
  date: string;
  type: ActivityType;
  amount: string;
  status: ActivityStatus;
  linkedDeal: string | null;
  notes: string;
}

// Sample wallet activity data
const walletActivities: WalletActivity[] = [
  {
    id: "TXN-38291",
    date: "2025-04-30",
    type: "add",
    amount: "₹ 2,00,000",
    status: "success",
    linkedDeal: null,
    notes: "IMPS UTR: 237619283746"
  },
  {
    id: "TXN-38245",
    date: "2025-04-25",
    type: "investment",
    amount: "₹ 50,000",
    status: "success",
    linkedDeal: "INV-9482",
    notes: "Shree Agro FPO Invoice Discounting"
  },
  {
    id: "TXN-38201",
    date: "2025-04-20",
    type: "return",
    amount: "₹ 31,500",
    status: "success",
    linkedDeal: "INV-9371",
    notes: "Principal + Interest from Maize WR"
  },
  {
    id: "TXN-38153",
    date: "2025-04-15",
    type: "withdraw",
    amount: "₹ 1,00,000",
    status: "processing",
    linkedDeal: null,
    notes: "IMPS to HDFC-XXXX4857"
  },
  {
    id: "TXN-38092",
    date: "2025-04-10",
    type: "refund",
    amount: "₹ 15,000",
    status: "success",
    linkedDeal: "INV-9355",
    notes: "Deal canceled - escrow refund"
  }
];

const Wallet = () => {
  const [addFundsOpen, setAddFundsOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [dateFilter, setDateFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  
  // Wallet summary data
  const walletSummary = {
    availableToInvest: "₹ 4,50,000",
    investedCapital: "₹ 12,75,000",
    earnings: "₹ 1,32,500",
    pendingWithdrawals: "₹ 1,00,000"
  };

  // Earnings data
  const earnings = {
    totalInterestEarned: "₹ 1,32,500",
    avgIrr: "14.2%",
    actualReturn: "13.5%", 
    tdsPaid: "₹ 13,250"
  };

  const getStatusColor = (status: ActivityStatus) => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "processing":
        return "text-amber-500";
      case "failed":
        return "text-red-600";
      default:
        return "";
    }
  };

  const getTypeLabel = (type: ActivityType) => {
    switch (type) {
      case "add":
        return "Add Funds";
      case "withdraw":
        return "Withdraw";
      case "investment":
        return "Investment";
      case "return":
        return "Return";
      case "refund":
        return "Escrow Refund";
      default:
        return type;
    }
  };

  return (
    <PageLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Wallet</h1>
        <p className="text-muted-foreground">Manage your funds and view transaction history</p>
      </div>

      {/* Section 1: Wallet Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 animate-fade-in">
        <Card className="bg-white shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground font-normal">Available to Invest</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{walletSummary.availableToInvest}</p>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground font-normal">Invested Capital (Locked)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{walletSummary.investedCapital}</p>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground font-normal">Earnings (Interest Earned)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold text-green-600">{walletSummary.earnings}</p>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground font-normal">Pending Withdrawals</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold text-amber-500">{walletSummary.pendingWithdrawals}</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-3 justify-end mb-4">
        <Button className="rounded-xl" onClick={() => setAddFundsOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Add Funds
        </Button>
        <Button className="rounded-xl" variant="outline" onClick={() => setWithdrawOpen(true)}>
          <ArrowDown className="mr-2 h-4 w-4" /> Withdraw
        </Button>
      </div>

      {/* Section 2: Wallet Activity Ledger */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Wallet Activity Ledger</CardTitle>
            <div className="flex flex-wrap gap-3">
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="last7">Last 7 Days</SelectItem>
                  <SelectItem value="last30">Last 30 Days</SelectItem>
                  <SelectItem value="last90">Last 90 Days</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="add">Add Funds</SelectItem>
                  <SelectItem value="withdraw">Withdraw</SelectItem>
                  <SelectItem value="investment">Investment</SelectItem>
                  <SelectItem value="return">Return</SelectItem>
                  <SelectItem value="refund">Escrow Refund</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Linked Deal</TableHead>
                <TableHead className="hidden md:table-cell">Notes/Txn ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {walletActivities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell>{new Date(activity.date).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}</TableCell>
                  <TableCell>{getTypeLabel(activity.type)}</TableCell>
                  <TableCell className={activity.type === "add" || activity.type === "return" || activity.type === "refund" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {activity.amount}
                  </TableCell>
                  <TableCell>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                      {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                    </span>
                  </TableCell>
                  <TableCell>
                    {activity.linkedDeal ? (
                      <a href={`/deals/${activity.linkedDeal}`} className="text-primary hover:underline">
                        {activity.linkedDeal}
                      </a>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="hidden md:table-cell max-w-[200px] truncate">
                    {activity.notes}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Section 5: Earnings Snapshot */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Earnings Snapshot</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" /> Interest Certificate
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Interest Earned</p>
              <p className="text-xl font-semibold text-green-600">{earnings.totalInterestEarned}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Average Net IRR</p>
              <p className="text-xl font-semibold">{earnings.avgIrr}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Actual Return</p>
              <p className="text-xl font-semibold">{earnings.actualReturn}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">TDS Deducted</p>
              <p className="text-xl font-semibold">{earnings.tdsPaid}</p>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <span>IRR vs Actual Return</span>
                <span>14.2% vs 13.5%</span>
              </div>
              <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[95%] rounded-full"></div>
              </div>
              <p className="text-xs text-muted-foreground">Difference due to TDS deduction and platform fees</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 6: Auto-Sweep Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Auto-Sweep Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Auto-sweep returns to wallet upon deal maturity</p>
                <p className="text-sm text-muted-foreground">Automatically transfer returns to your wallet when deals mature</p>
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="auto-sweep" className="mr-2 rounded" checked />
                <Label htmlFor="auto-sweep">ON</Label>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Label htmlFor="schedule">Schedule:</Label>
              <Select defaultValue="weekly">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select schedule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Summary of auto-swept transactions</p>
              <div className="text-sm text-muted-foreground">
                <p>Last auto-sweep: April 30, 2025 - ₹ 31,500</p>
                <p>Total auto-swept (last 30 days): ₹ 87,500</p>
                <p>Next scheduled auto-sweep: May 7, 2025</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 3: Add Funds Modal */}
      <Dialog open={addFundsOpen} onOpenChange={setAddFundsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Add Funds to Wallet</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Bank Transfer Instructions</h3>
              <div className="rounded-md bg-muted p-4 text-sm">
                <p className="mb-2 font-medium">AgriCred Escrow Account</p>
                <p>Account Name: AgriCred Investor Escrow</p>
                <p>Account Number: XXXXX7685</p>
                <p>IFSC Code: HDFC0000018</p>
                <p>Bank: HDFC Bank, Fort Branch</p>
                <p className="mt-2 text-xs italic">Please include your Investor ID in remarks for faster reconciliation</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" placeholder="Enter amount" type="text" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="utr">UTR Number / Transaction ID</Label>
              <Input id="utr" placeholder="Enter UTR/Transaction ID" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="utr-proof">Upload Proof (Optional)</Label>
              <Input id="utr-proof" type="file" className="cursor-pointer" />
              <p className="text-xs text-muted-foreground">Upload screenshot of payment confirmation (PNG, JPG, PDF)</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Last 3 Successful Adds</h4>
              <div className="text-sm space-y-1">
                <p>Apr 10, 2025 - ₹ 1,00,000 - IMPS (UTR: 2372****746)</p>
                <p>Mar 22, 2025 - ₹ 2,50,000 - NEFT (UTR: 8341****192)</p>
                <p>Feb 15, 2025 - ₹ 50,000 - RTGS (UTR: 9631****028)</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddFundsOpen(false)}>Cancel</Button>
            <Button onClick={() => setAddFundsOpen(false)}>Submit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Section 4: Withdraw Funds Modal */}
      <Dialog open={withdrawOpen} onOpenChange={setWithdrawOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Withdraw Funds</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Bank Account</h3>
              <div className="rounded-md bg-muted p-4 text-sm">
                <p>HDFC Bank - XXXX4857</p>
                <p>Rakesh Sharma</p>
                <p className="mt-2 text-xs">
                  <a href="/account" className="text-primary hover:underline">Edit bank details</a>
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="withdraw-amount">Withdrawal Amount</Label>
              <p className="text-xs text-muted-foreground mb-1">Available balance: ₹ 4,50,000</p>
              <Input id="withdraw-amount" placeholder="Enter amount (min ₹ 1,000)" type="text" />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Withdrawal History</h4>
              <div className="text-sm space-y-1">
                <p>Apr 15, 2025 - ₹ 1,00,000 - Processing</p>
                <p>Mar 08, 2025 - ₹ 2,00,000 - Completed</p>
                <p>Feb 01, 2025 - ₹ 1,50,000 - Completed</p>
              </div>
            </div>

            <div className="space-y-1 text-sm">
              <p className="font-semibold">Estimated processing time: 24-48 hours</p>
              <p className="text-xs text-muted-foreground">Withdrawals processed only on banking days</p>
            </div>

            <div className="rounded-md bg-amber-50 border border-amber-100 p-3 text-xs text-amber-800">
              <p>All withdrawals are processed via the regulatory compliant AgriCred escrow account as per RBI guidelines. Processing time depends on banking hours and may take up to 48 hours during holidays.</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setWithdrawOpen(false)}>Cancel</Button>
            <Button onClick={() => setWithdrawOpen(false)}>Withdraw Funds</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
};

export default Wallet;
