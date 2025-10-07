
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MaturityItem {
  id: string;
  date: string;
  amount: string;
  count: number;
}

interface MaturityTimelineProps {
  items: MaturityItem[];
}

export const MaturityTimeline = ({ items }: MaturityTimelineProps) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 300;
    const newPosition =
      direction === "left"
        ? scrollPosition - scrollAmount
        : scrollPosition + scrollAmount;

    container.scrollTo({
      left: newPosition,
      behavior: "smooth",
    });

    setScrollPosition(newPosition);
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">Maturity Timeline</h3>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("left")}
            disabled={scrollPosition <= 0}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("right")}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-[200px] border rounded-xl p-3 cursor-pointer hover:border-primary-300 transition-colors"
          >
            <div className="text-sm font-medium">{item.date}</div>
            <div className="mt-2">
              <div className="text-lg font-semibold">{item.amount}</div>
              <div className="text-xs text-muted-foreground">
                {item.count} {item.count === 1 ? "deal" : "deals"}
              </div>
            </div>
            <div className={cn(
              "mt-2 h-1.5 rounded-full",
              item.date.includes("Jul") ? "bg-status-onTrack" : 
              item.date.includes("Aug") ? "bg-status-delayed" : "bg-primary-200"
            )} />
          </div>
        ))}
      </div>
    </div>
  );
};
