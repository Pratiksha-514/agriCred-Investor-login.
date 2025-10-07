
interface DealProgressBarProps {
  progress: number;
  startDate: string;
  endDate: string;
  currentDate: string;
}

const DealProgressBar = ({ progress, startDate, endDate, currentDate }: DealProgressBarProps) => {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm text-gray-600">
        <span>📍 Start: {startDate}</span>
        <span>📅 Today: {currentDate}</span>
        <span>🎯 Maturity: {endDate}</span>
      </div>
      <div className="relative">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
          {progress}% Complete
        </div>
      </div>
    </div>
  );
};

export default DealProgressBar;
