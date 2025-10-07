
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, addDays } from "date-fns";

interface MaturityItem {
  date: Date;
  amount: string;
  deals: number;
  status: "matured" | "upcoming" | "delayed";
}

interface MaturityCalendarProps {
  maturities: MaturityItem[];
}

export const MaturityCalendar = ({ maturities }: MaturityCalendarProps) => {
  const [date, setDate] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const getDayClassNames = (day: Date | undefined) => {
    if (!day) return "";
    
    const maturity = maturities.find(
      (m) => format(m.date, "yyyy-MM-dd") === format(day, "yyyy-MM-dd")
    );
    
    if (!maturity) return "";
    
    if (maturity.status === "matured") return "bg-status-onTrack/20";
    if (maturity.status === "upcoming") return "bg-status-delayed/20";
    if (maturity.status === "delayed") return "bg-status-defaulted/20";
    
    return "";
  };

  const selectedDateMaturities = selectedDate
    ? maturities.filter(
        (m) => format(m.date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
      )
    : [];

  const today = new Date();
  
  // Generate demo maturity data for the next 7 days if none selected
  const upcomingMaturities = !selectedDate
    ? [
        {
          date: addDays(today, 2),
          amount: "₹1,25,000",
          deals: 2,
          status: "upcoming" as const,
        },
        {
          date: addDays(today, 5),
          amount: "₹3,50,000",
          deals: 1,
          status: "upcoming" as const,
        },
        {
          date: addDays(today, 7),
          amount: "₹2,10,000",
          deals: 3,
          status: "upcoming" as const,
        },
      ]
    : [];

  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
      <h3 className="font-medium mb-4">Maturity Calendar</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            month={date}
            onMonthChange={setDate}
            className={cn("rounded-md border pointer-events-auto")}
            classNames={{
              day_today: "bg-primary-50 text-primary-700",
              day: "hover:bg-primary-50",
              day_selected: "bg-primary text-primary-foreground",
              day_outside: "text-muted-foreground opacity-50",
              head_cell: "text-muted-foreground",
              nav_button: "bg-transparent p-0 opacity-50 hover:opacity-100",
              nav_button_previous: "absolute left-1",
              nav_button_next: "absolute right-1",
            }}
            components={{
              DayContent: (props) => {
                const maturity = maturities.find(
                  (m) => format(m.date, "yyyy-MM-dd") === format(props.date, "yyyy-MM-dd")
                );
                
                return (
                  <div className="relative h-9 w-9 p-0 flex items-center justify-center">
                    {props.date.getDate()}
                    {maturity && (
                      <div
                        className={cn(
                          "absolute bottom-1 h-1 w-1 rounded-full",
                          maturity.status === "matured" ? "bg-status-onTrack" : 
                          maturity.status === "upcoming" ? "bg-status-delayed" : 
                          "bg-status-defaulted"
                        )}
                      />
                    )}
                  </div>
                );
              },
            }}
          />
          <div className="mt-4 flex items-center justify-center text-sm gap-6">
            <div className="flex items-center">
              <div className="h-3 w-3 rounded-full bg-status-onTrack mr-2"></div>
              <span>Matured</span>
            </div>
            <div className="flex items-center">
              <div className="h-3 w-3 rounded-full bg-status-delayed mr-2"></div>
              <span>Upcoming</span>
            </div>
            <div className="flex items-center">
              <div className="h-3 w-3 rounded-full bg-status-defaulted mr-2"></div>
              <span>Delayed</span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-medium mb-3">
            {selectedDate
              ? `Maturities on ${format(selectedDate, "dd MMM yyyy")}`
              : "Upcoming Maturities"}
          </h4>
          
          {(selectedDateMaturities.length > 0
            ? selectedDateMaturities
            : upcomingMaturities
          ).map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-3 mb-3 last:mb-0"
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">{item.amount}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.deals} {item.deals === 1 ? "deal" : "deals"}
                  </div>
                </div>
                <div className={cn(
                  "status-badge",
                  `status-${item.status === "matured" ? "onTrack" : 
                    item.status === "upcoming" ? "delayed" : "defaulted"}`
                )}>
                  {item.status === "matured" ? "Matured" : 
                   item.status === "upcoming" ? "Upcoming" : "Delayed"}
                </div>
              </div>
              <div className="text-xs mt-2">
                {format(item.date, "dd MMM yyyy")}
              </div>
            </div>
          ))}
          
          {selectedDateMaturities.length === 0 && selectedDate && (
            <div className="text-center py-8 text-muted-foreground">
              No maturities on this date
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
