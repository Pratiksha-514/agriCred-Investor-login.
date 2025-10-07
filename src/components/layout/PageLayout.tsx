
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile sidebar */}
      {isMobile && (
        <>
          <div
            className={`fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity ${
              sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setSidebarOpen(false)}
          />
          <div
            className={`fixed inset-y-0 left-0 z-50 w-64 transition-transform transform ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
             <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
          </div>
        </>
      )}

      {/* Desktop sidebar */}
      {!isMobile &&  <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />}

      <div className="flex-1 flex flex-col min-w-0">
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        
        {/* Mobile menu button */}
        {isMobile && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 left-3 z-50"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        )}
        
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
