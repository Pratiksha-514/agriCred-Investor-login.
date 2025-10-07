
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type WarningSignal = {
  type: string;
  triggered: boolean;
  details: string;
};

type WarningSignalsProps = {
  signals: WarningSignal[];
};

export default function WarningSignals({ signals }: WarningSignalsProps) {
  const activeSignals = signals.filter(signal => signal.triggered);
  
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">
          🚨 Early Warning Signals
        </CardTitle>
        <p className="text-sm text-gray-500">
          ⚠️ Risk Flags Raised by AgriCred Engine
        </p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">Signal Type</th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">Details</th>
              </tr>
            </thead>
            <tbody>
              {signals.map((signal, index) => (
                <tr 
                  key={index} 
                  className={`border-b border-gray-100 ${signal.triggered ? 'bg-red-50' : ''}`}
                >
                  <td className="py-2 px-4 text-sm">{signal.type}</td>
                  <td className="py-2 px-4 text-sm">
                    {signal.triggered ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        ✅ Triggered
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        ❌ Not Detected
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-4 text-sm">{signal.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {activeSignals.length > 0 && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm font-medium text-red-800">
              ⚠️ {activeSignals.length} active warning signals detected. Review carefully before investing.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
