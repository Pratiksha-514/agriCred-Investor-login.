
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ChartData {
  name: string;
  value: number;
  color: string;
}

interface PortfolioChartProps {
  title: string;
  data: ChartData[];
}

export const PortfolioChart = ({ title, data }: PortfolioChartProps) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100 h-full">
      <h3 className="font-medium mb-4">{title}</h3>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => `${value}%`}
              contentStyle={{ borderRadius: '8px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)' }}
            />
            <Legend 
              layout="vertical" 
              verticalAlign="middle" 
              align="right"
              formatter={(value) => <span className="text-sm">{value}</span>} 
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
