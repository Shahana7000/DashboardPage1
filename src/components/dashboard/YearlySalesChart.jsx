import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const data = [
  { month: "Jan", sales: 350 },
  { month: "Feb", sales: 420 },
  { month: "Mar", sales: 300 },
  { month: "Apr", sales: 380 },
  { month: "May", sales: 500 },
  { month: "Jun", sales: 420 },
  { month: "Jul", sales: 460 },
  { month: "Aug", sales: 480 },
  { month: "Sep", sales: 380 },
  { month: "Oct", sales: 360 },
  { month: "Nov", sales: 320 },
  { month: "Dec", sales: 470 }
];

const YearlySalesChart = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border-2">
      <h3 className="mb-4 font-medium">Yearly Sales Graph</h3>

      <AreaChart width={900} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="sales"
          stroke="#3b82f6"
          fill="#93c5fd"
        />
      </AreaChart>
    </div>
  );
};

export default YearlySalesChart;