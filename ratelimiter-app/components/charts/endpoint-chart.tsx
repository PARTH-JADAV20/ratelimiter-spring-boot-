"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

interface EndpointChartProps {
  data?: any[]
}

export function EndpointChart({ data: propData }: EndpointChartProps) {
  const chartData = propData && propData.length > 0 ? propData : [
    { endpoint: "No data", count: 0 },
  ]

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 30, right: 30 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.1} horizontal={false} />
          <XAxis type="number" hide />
          <YAxis 
            dataKey="endpoint" 
            type="category" 
            stroke="var(--muted-foreground)" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            width={100}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: "var(--popover)", 
              border: "1px solid var(--border)",
              borderRadius: "8px",
              backdropFilter: "blur(4px)",
              color: "var(--foreground)"
            }}
            cursor={{ fill: "var(--muted)", opacity: 0.1 }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === 0 ? "hsl(var(--primary))" : "rgba(255,255,255,0.2)"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
