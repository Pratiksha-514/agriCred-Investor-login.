
import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { timeFrameOptions } from "@/data/marketTrendsData";

interface TimeFrameSelectorProps {
  selectedTimeFrame: string;
  onTimeFrameChange: (value: string) => void;
}

const TimeFrameSelector = ({ selectedTimeFrame, onTimeFrameChange }: TimeFrameSelectorProps) => {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">Time Frame:</span>
        <Select value={selectedTimeFrame} onValueChange={onTimeFrameChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select time frame" />
          </SelectTrigger>
          <SelectContent>
            {timeFrameOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default TimeFrameSelector;
