
import { PageLayout } from "@/components/layout/PageLayout";
import { InvestmentTable } from "@/components/investments/InvestmentTable";
import { MaturityCalendar } from "@/components/investments/MaturityCalendar";
import { format, addDays } from "date-fns";

const Investments = () => {
  const activeInvestments = [
    {
      id: "INV-9481",
      entity: "Trader Y",
      amount: "₹2L",
      irr: "14.3%",
      tenure: "90d",
      maturity: "25 Jul",
      status: "onTrack" as const,
      paymentSchedule: [
        { date: "25 Jul 2025", amount: "₹2.15L" }
      ],
      buyerUpdates: "XYZ Mill has confirmed payment on schedule.",
      verificationLogs: [
        "15 May 2025: Document re-verification complete - All OK",
        "10 Jun 2025: Buyer payment commitment reconfirmed",
      ],
    },
    {
      id: "INV-9477",
      entity: "FPO-Z",
      amount: "₹1.5L",
      irr: "13.8%",
      tenure: "60d",
      maturity: "10 Jul",
      status: "onTrack" as const,
      paymentSchedule: [
        { date: "10 Jul 2025", amount: "₹1.62L" }
      ],
    },
    {
      id: "INV-9475",
      entity: "Agro Traders",
      amount: "₹3L",
      irr: "15.2%",
      tenure: "120d",
      maturity: "15 Aug",
      status: "onTrack" as const,
      paymentSchedule: [
        { date: "15 Aug 2025", amount: "₹3.45L" }
      ],
      verificationLogs: [
        "20 May 2025: Document re-verification complete - All OK",
      ],
    },
    {
      id: "INV-9472",
      entity: "Rice Mills Ltd",
      amount: "₹4L",
      irr: "12.9%",
      tenure: "45d",
      maturity: "05 Jul",
      status: "delayed" as const,
      paymentSchedule: [
        { date: "05 Jul 2025", amount: "₹4.25L" }
      ],
      buyerUpdates: "Payment expected to be delayed by 5-7 days.",
      verificationLogs: [
        "25 Jun 2025: Payment delay notification received",
        "26 Jun 2025: Follow-up with repayment party completed",
      ],
    },
  ];

  const completedInvestments = [
    {
      id: "INV-9450",
      entity: "Farmer Group A",
      amount: "₹1.8L",
      irr: "13.4%",
      tenure: "60d",
      maturity: "Completed",
      status: "onTrack" as const,
      paymentSchedule: [
        { date: "15 May 2025", amount: "₹1.94L" }
      ],
    },
    {
      id: "INV-9447",
      entity: "Pulses Co-op",
      amount: "₹2.5L",
      irr: "14.8%",
      tenure: "90d",
      maturity: "Completed",
      status: "onTrack" as const,
      paymentSchedule: [
        { date: "10 May 2025", amount: "₹2.83L" }
      ],
    },
    {
      id: "INV-9435",
      entity: "Wheat Processors",
      amount: "₹3.2L",
      irr: "12.5%",
      tenure: "45d",
      maturity: "Completed",
      status: "delayed" as const,
      paymentSchedule: [
        { date: "05 May 2025", amount: "₹3.34L" }
      ],
      verificationLogs: [
        "01 May 2025: Payment delayed by 3 days",
        "04 May 2025: Payment received in full",
      ],
    },
  ];

  const today = new Date();
  
  // Sample maturity data for visualization
  const maturities = [
    {
      date: addDays(today, 2),
      amount: "₹1.25L",
      deals: 1,
      status: "upcoming" as const,
    },
    {
      date: addDays(today, 5),
      amount: "₹4.00L",
      deals: 1,
      status: "upcoming" as const,
    },
    {
      date: addDays(today, 15),
      amount: "₹3.00L",
      deals: 1,
      status: "upcoming" as const,
    },
    {
      date: addDays(today, -5),
      amount: "₹2.50L",
      deals: 1,
      status: "matured" as const,
    },
    {
      date: addDays(today, -10),
      amount: "₹1.80L",
      deals: 1,
      status: "matured" as const,
    },
    {
      date: addDays(today, -3),
      amount: "₹3.25L",
      deals: 1,
      status: "delayed" as const,
    },
  ];

  return (
    <PageLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Investments</h1>
        <p className="text-muted-foreground">
          Track and manage your active and completed investment deals
        </p>
      </div>

      <div className="space-y-6">
        <InvestmentTable investments={activeInvestments} title="Active Deals" dealId={""} id={""} entity={""} amount={""} irr={""} tenure={""} maturity={""} status={"onTrack"} paymentSchedule={[]} />
        <InvestmentTable investments={completedInvestments} title="Completed Deals" dealId={""} id={""} entity={""} amount={""} irr={""} tenure={""} maturity={""} status={"delayed"} paymentSchedule={[]} />
        <MaturityCalendar maturities={maturities} />
      </div>
    </PageLayout>
  );
};

export default Investments;
