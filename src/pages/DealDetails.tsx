import { Link, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import DealProgressBar from '@/components/investments/DealProgressBar';
import { PageLayout } from '@/components/layout/PageLayout';
import { ArrowLeft } from 'lucide-react';

const DealDetails = () => {
  const { dealId } = useParams();

  const dealData = {
    dealId: 'AGRI-ID-4832',
    commodity: 'Tur',
    loanType: 'Invoice Discounting',
    trader: 'Shakti Agro',
    disbursementDate: '18 April 2025',
    maturityDate: '17 May 2025',
    status: 'Active',
    riskCategory: 'Moderate',
    repaymentTimeline: '29 days',
    expectedReturn: '₹1,04,583',
    investedAmount: '₹1,00,000',
    irr: '9.1%',
    returnsAccrued: '₹3,972',
    expectedYield: '₹4,583',
    timeElapsed: 39,
    riskScore: 63,
    portfolioExposure: '3.7%'
  };

  const timelineEvents = [
    { date: '10 Apr', event: 'Invoice Issued', status: '✅ Done', notes: 'Vikas Mill - ₹1.25L' },
    { date: '12 Apr', event: 'Invoice Verified (e-Invoice)', status: '✅ Done', notes: 'IRN No. generated' },
    { date: '15 Apr', event: 'Credit Underwriting Done', status: '✅ Done', notes: 'AgriCred Score: 63' },
    { date: '18 Apr', event: 'Funds Disbursed to Trader', status: '✅ Done', notes: '₹1,00,000 disbursed' },
    { date: '17 May', event: 'Payment Due from Buyer', status: '⏳ Pending', notes: '₹1,25,000 expected' },
    { date: '19 May', event: 'Payout to Investor', status: '⏳ Pending', notes: '₹1,04,583 scheduled' }
  ];

  const invoiceDetails = {
    invoiceId: 'INV-9342',
    buyerName: 'Vikas Mill Pvt Ltd',
    invoiceDate: '10 April 2025',
    invoiceValue: '₹1,25,000',
    paymentDueDate: '17 May 2025',
    irnValidated: true,
    buyerGstin: '27AAACV1234E1Z3',
    tradeChannel: 'Private Buyer'
  };

  const traderProfile = {
    entityType: 'Trader (Private)',
    region: 'Maharashtra',
    agriCredScore: '63 / 100',
    verifiedKyc: true,
    avgReturn: '8.7%',
    previousDeals: '14 deals, ₹24L disbursed',
    defaultHistory: 'None',
    collateralOffered: 'None',
    recourseTerms: 'Personal & Corporate'
  };

  return (
    <PageLayout>
    <div className=" space-y-6 bg-gray-50 min-h-screen">
    <Link to="/explore" className="flex items-center text-primary hover:text-primary/80 mb-4">
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="text-sm">Back to Dashboard</span>
        </Link>
      {/* Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Deal Details</h1>
            <p className="text-gray-600">Comprehensive overview and tracking</p>
          </div>
          <Badge className="bg-green-100 text-green-800">✅ {dealData.status}</Badge>
        </div>
      </div>

      {/* Deal Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-emerald-800">🟢 Deal Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Deal ID</label>
                <p className="text-lg font-semibold">{dealData.dealId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Commodity</label>
                <p className="text-lg">{dealData.commodity}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Loan Type</label>
                <p className="text-lg">{dealData.loanType}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Trader</label>
                <Button variant="link" className="text-emerald-600 p-0 h-auto font-semibold">
                  {dealData.trader}
                </Button>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Disbursement Date</label>
                <p className="text-lg">{dealData.disbursementDate}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Maturity Date</label>
                <p className="text-lg">{dealData.maturityDate}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Risk Category</label>
                <p className="text-lg">🟡 {dealData.riskCategory}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Repayment Timeline</label>
                <p className="text-lg">{dealData.repaymentTimeline}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Expected Return</label>
                <p className="text-lg font-semibold text-green-600">{dealData.expectedReturn}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Invested Amount</label>
                <p className="text-lg font-semibold">{dealData.investedAmount}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">IRR</label>
                <p className="text-lg font-semibold text-green-600">{dealData.irr}</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Recourse:</span>
                  <span className="text-sm">✅ Yes (to Trader)</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Investment Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-emerald-800">📈 Investment Performance Snapshot</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500">Returns Accrued Till Date</label>
              <p className="text-2xl font-bold text-green-600">{dealData.returnsAccrued}</p>
              <p className="text-sm text-gray-500">(auto-updated daily)</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Expected Total Yield</label>
              <p className="text-2xl font-bold">{dealData.expectedYield}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Time Elapsed Since Disbursement</label>
              <p className="text-2xl font-bold">{dealData.timeElapsed}%</p>
            </div>
          </div>

          <DealProgressBar 
            progress={dealData.timeElapsed}
            startDate="18 Apr"
            currentDate="Today"
            endDate="17 May"
          />

          <div className="flex flex-wrap gap-3">
            <Badge className="bg-green-100 text-green-800">✅ On Schedule</Badge>
            <Badge className="bg-yellow-100 text-yellow-800">🕵️‍♂️ Risk Score: {dealData.riskScore} / 100</Badge>
            <Badge className="bg-blue-100 text-blue-800">📊 Exposure: {dealData.portfolioExposure} of portfolio</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Deal Lifecycle Events */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-emerald-800">📋 Deal Lifecycle Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Event</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Notes</th>
                </tr>
              </thead>
              <tbody>
                {timelineEvents.map((event, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{event.date}</td>
                    <td className="py-3 px-4">{event.event}</td>
                    <td className="py-3 px-4">{event.status}</td>
                    <td className="py-3 px-4 text-gray-600">{event.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Invoice Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-emerald-800">🧾 Invoice Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(invoiceDetails).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-sm font-medium text-gray-500 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="text-sm">
                    {key === 'irnValidated' ? (value ? '✅ Validated' : '❌ Not Validated') : value}
                  </span>
                </div>
              ))}
              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full">Download Invoice (PDF)</Button>
                <Button variant="outline" className="w-full">View IRN Details</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trader Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-emerald-800">🧑‍🌾 Trader Profile – Shakti Agro</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(traderProfile).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-sm font-medium text-gray-500 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="text-sm">
                    {key === 'verifiedKyc' ? (value ? '✅ Yes' : '❌ No') : 
                     key === 'defaultHistory' ? `❌ ${value}` :
                     key === 'collateralOffered' ? `❌ ${value}` :
                     key === 'recourseTerms' ? `✅ ${value}` : value}
                  </span>
                </div>
              ))}
              <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700">
                🔗 View Full Trader Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Evaluation & Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-emerald-800">🔐 Risk Evaluation Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">AgriCred Internal Score</label>
                <div className="flex items-center space-x-3">
                  <Progress value={63} className="flex-1" />
                  <span className="text-lg font-semibold">63/100</span>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Risk Band</label>
                <p className="text-lg">🟡 Moderate</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Factors Considered</label>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Trader's repayment history</li>
                  <li>• Buyer's financial reliability</li>
                  <li>• Invoice verification (GST/e-Invoice compliant)</li>
                  <li>• Past defaults & legal checks</li>
                  <li>• Exposure concentration & portfolio health</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-emerald-800">📎 Attached Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                '📄 Invoice Copy (PDF)',
                '🧾 Trader KYC (PAN, GST, Aadhaar)',
                '📝 Risk Memo (PDF)',
                '🧠 Underwriting Note',
                '💼 Disbursement Proof',
                '🤝 Agreement between AgriCred and Trader'
              ].map((doc, index) => (
                <Button key={index} variant="outline" className="w-full justify-start">
                  {doc}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notification & Support */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-emerald-800">🔔 Notification & Tracking</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Status Updates:</h4>
            <div className="space-y-2">
              <p className="text-sm">📩 "Repayment due in 20 days"</p>
              <p className="text-sm">⏰ "No delays reported"</p>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Auto Alerts:</h4>
            <div className="space-y-2">
              <p className="text-sm">🔔 SMS/Email alerts 3 days before maturity</p>
              <p className="text-sm">🔔 Notification on repayment receipt</p>
              <p className="text-sm">🔔 Alert if buyer delays payment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Help & Support */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-emerald-800">📘 Help & Support</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h4 className="font-medium text-gray-700">🔍 Need help with this deal?</h4>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline">View FAQs on repayment</Button>
              <Button variant="outline">Contact support</Button>
              <Button variant="outline">See dispute redressal policy</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </PageLayout>
);
};

export default DealDetails;
