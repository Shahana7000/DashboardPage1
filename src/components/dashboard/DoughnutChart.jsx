

import { PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "NEFT", value: 5483 },
  { name: "AMEMBER", value: 87942 }
];

// const COLORS = ["#2ec7ff", "#7a5cff"];

const COLORS = ["#818cf8", "#60a5fa"];

const DoughnutChart = () => {
  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm w-fit">
      
      <h3 className="mb-4 font-semibold text-gray-700">Title</h3>

      <div className="flex items-center gap-10">

        {/* Chart */}
        <PieChart width={180} height={180}>
          <Pie
            data={data}
            innerRadius={55}
            outerRadius={80}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>

        {/* Custom Legend */}
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-3">

              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              ></span>

              <span className="text-gray-600 font-medium">
                {item.name}
              </span>

              <span className="ml-6 font-semibold text-gray-800">
                {item.value}
              </span>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default DoughnutChart;