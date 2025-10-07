
import { cn } from "@/lib/utils";
import { 
  LayoutGrid, 
  FolderOpen, 
  Briefcase, 
  TrendingDown,
  Bell, 
  Settings,
  Files,
  TrendingUp,
  Wallet,
  HelpCircle
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import logo from "../../../public/logo.svg";

type NavItemProps = {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive: boolean;
};

const NavItem = ({ icon, label, href, isActive }: NavItemProps) => {
  return (
    <Link
      to={href}
       className={cn(
                "flex items-center px-3 py-2 text-sm rounded-md text-white hover:text-agricred-green-dark transition-colors",
                "hover:bg-gray-100,text-agricred-green-dark",
                isActive
                  ? "bg-agricred-green-light text-agricred-green-dark font-medium"
                  : "text-white" ,"hover:text-agricred-green-dark",
                !open && "justify-center"
              )}
    >
      
      <div className="w-5 h-5">{icon}</div>
      <span  className="ml-3">{label}</span>
    </Link>
  );
};
interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}
 export const Sidebar=({ open, setOpen }: SidebarProps) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { icon: <LayoutGrid size={20} />, label: "Dashboard", href: "/" },
    { icon: <FolderOpen size={20} />, label: "Explore Deals", href: "/explore" },
    { icon: <Briefcase size={20} />, label: "My Investments", href: "/investments" },
    { icon: <Wallet size={20} />, label: "My Wallet", href: "/wallet" },
    { icon: <TrendingDown size={20} />, label: "Risk & Credit Engine", href: "/risk-engine" },
    { icon: <TrendingUp size={20} />, label: "Market Intelligence", href: "/market" },
    { icon: <Files size={20} />, label: "Documents & Reports", href: "/documents" },
    { icon: <HelpCircle size={20} />, label: "Support", href: "/notifications" },
    { icon: <Settings size={20} />, label: "Settings", href: "/account" },
  ];

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#1b5e20] flex-shrink-0 overflow-y-auto  border-sidebar-border md:relative",
        open ? "w-64" : "w-20"
      )}
    >
      {/* Header with logo */}
      <div className="h-16 flex bg-white items-center px-4 ">
        <div className={cn("flex items-center", !open && "justify-center w-full")}>
          {open ? (
            <div className="flex items-center">
              <img src={logo} alt="Logo"  className="h-8 w-8 mr-2" />
             
              <span className="font-semibold text-xl">AgriCred</span>
            </div>
          ) : (
            <img
              src={logo}
              alt="AgriCred Logo"
              className="h-8 w-8"
            />
          )}
        </div>
      </div>

      {/* Navigation */}
      {/* <nav className="p-2 space-y-1 text-sm">
          {navItems.map((item) => (
            <NavItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              href={item.href}
              isActive={
                currentPath === item.href ||
                (item.href !== "/" && currentPath.startsWith(item.href))
              }
              
            />
            
          ))}
          
        </nav> */}
        <nav className="p-2 space-y-1 ">
        {navItems.map((item) => {
          const isActive = window.location.pathname === item.href;

          return (
            <Link
              key={item.label}
              to={item.href}
              className={cn(
                "flex items-center px-3 py-2 text-sm rounded-md text-agricred-green-dark transition-colors",
                "hover:bg-gray-100","hover:text-agricred-green-dark",
                isActive
                  ? "bg-agricred-green-light text-agricred-green-dark font-medium"
                  : "text-white" ,"hover:text-agricred-green-dark",
                !open && "justify-center"
              )}
            >
             {item.icon}
              {open && <span className="ml-3">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
    
    
  );
};
export default Sidebar;