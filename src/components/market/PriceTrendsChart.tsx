
import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

interface PriceTrendsChartProps {
  data: any[];
  title: string;
  description?: string;
  showTable?: boolean;
}

const PriceTrendsChart = ({ data, title, description, showTable = true }: PriceTrendsChartProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="tur" stroke="#8884d8" name="Tur (Arhar)" strokeWidth={2} />
              <Line type="monotone" dataKey="wheat" stroke="#82ca9d" name="Wheat" strokeWidth={2} />
              <Line type="monotone" dataKey="soybean" stroke="#ffc658" name="Soybean" strokeWidth={2} />
              <Line type="monotone" dataKey="cotton" stroke="#ff8042" name="Cotton" strokeWidth={2} />
              <Line type="monotone" dataKey="msp_tur" stroke="#ff0000" strokeDasharray="5 5" name="MSP (Tur)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {showTable && (
          <div className="mt-6 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead>
                  <TableHead>Tur (Arhar)</TableHead>
                  <TableHead>Wheat</TableHead>
                  <TableHead>Soybean</TableHead>
                  <TableHead>Cotton</TableHead>
                  <TableHead>MSP (Tur)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>₹{item.tur}/qtl</TableCell>
                    <TableCell>₹{item.wheat}/qtl</TableCell>
                    <TableCell>₹{item.soybean}/qtl</TableCell>
                    <TableCell>₹{item.cotton}/qtl</TableCell>
                    <TableCell>₹{item.msp_tur}/qtl</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PriceTrendsChart;
