import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "JAN", sales: 3400 },
  { month: "FEB", sales: 4200 },
  { month: "MAR", sales: 2900 },
  { month: "APR", sales: 3800 },
  { month: "MAY", sales: 5000 },
  { month: "JUN", sales: 4200 },
  { month: "JUL", sales: 4600 },
  { month: "AUG", sales: 4800 },
  { month: "SEP", sales: 3600 },
  { month: "OCT", sales: 3600 },
  { month: "NOV", sales: 3100 },
  { month: "DEC", sales: 4700 }
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    const formattedValue = new Intl.NumberFormat('en-US').format(value);
    return (
      <div className="bg-[#1b2559] text-white px-3 py-2 rounded-lg text-sm flex flex-col items-center">
        <span className="text-gray-300 text-xs">{formattedValue} sales</span>
        <span className="font-bold">${formattedValue}</span>
      </div>
    );
  }
  return null;
};

const YearlySalesChart = () => {
  // Add a formatter for Y axis to show '100k', '200k' instead of numbers
  const yAxisFormatter = (value) => {
    return `${value / 10}k`; // mock mapping to match visual (e.g. 3000 -> 300k visually for this demo)
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] w-full">
      <h3 className="mb-6 font-semibold text-[#1b2559] text-lg">Yearly Sales Graph</h3>

      <div className="h-[250px] md:h-[350px] w-full text-sm text-[#a3aed0]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 20, right: 30, left: 30, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4318ff" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#4318ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="0" vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3aed0', dy: 15, fontSize: 12, fontWeight: 500, textAnchor: 'middle' }}
              interval={0}
              scale="point"
              padding={{ left: 30, right: 30 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3aed0', dx: -5 }}
              tickFormatter={yAxisFormatter}
              domain={[1000, 5000]}
              ticks={[1000, 2000, 3000, 4000, 5000]}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: '#1b2559', strokeWidth: 1.5, strokeDasharray: '0' }}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#1b2559"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorSales)"
              activeDot={{ r: 6, fill: '#1b2559', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default YearlySalesChart;