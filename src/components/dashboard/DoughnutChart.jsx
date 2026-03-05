

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "NEFT", value: 50, displayValue: 5483 },
  { name: "AMEMBER", value: 50, displayValue: 87942 }
];

const COLORS = ["url(#colorNeft)", "url(#colorAmember)"];

const DoughnutChart = () => {
  return (
    <div className="bg-white p-6 rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] w-full">

      <h3 className="mb-6 font-semibold text-[#1b2559] text-lg">Title</h3>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">

        {/* Chart */}
        <div className="relative h-[240px] w-[240px] md:w-full flex justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                <linearGradient id="colorNeft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9CE3FE" />
                  <stop offset="100%" stopColor="#45BBE6" />
                </linearGradient>
                <linearGradient id="colorAmember" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#876EF8" />
                  <stop offset="100%" stopColor="#4D31E0" />
                </linearGradient>
              </defs>
              <Pie
                data={data}
                innerRadius={55}
                outerRadius={115}
                dataKey="value"
                stroke="#ffffff"
                strokeWidth={0}
                cornerRadius={0}
                startAngle={180}
                endAngle={-180}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Custom Legend */}
        <div className="space-y-5">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-3">

              <span
                className="w-3 h-3 rounded-full"
                style={{
                  background: index === 0 ? '#68D6FE' : '#7058F5'
                }}
              ></span>

              <span className="text-[#a3aed0] font-medium text-sm">
                {item.name}
              </span>

              <span className="ml-4 font-bold text-[#1b2559]">
                {item.displayValue}
              </span>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default DoughnutChart;