
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import Investments from "./pages/Investments";
import Wallet from "./pages/Wallet";
import RiskEngine from "./pages/RiskEngine";
import MarketIntelligence from "./pages/MarketIntelligence";
import Documents from "./pages/Documents";
import Notifications from "./pages/Notifications";
import Account from "./pages/Account";
import DealDetail from "./pages/DealDetail";
import NotFound from "./pages/NotFound";
import DealDetails from "./pages/DealDetails";

// Create a new QueryClient instance
const queryClient = new QueryClient();

const App = () => (
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/risk-engine" element={<RiskEngine />} />
            <Route path="/market" element={<MarketIntelligence />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/account" element={<Account />} />
            <Route path="/deals/:dealId" element={<DealDetail />} />
            <Route path="/deal/:dealId" element={<DealDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </React.StrictMode>
);

export default App;
