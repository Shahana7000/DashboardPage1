import Chart from "react-apexcharts";

const SalesCard = () => {

  const series = [
    {
      name: "Sales",
      data: [30, 40, 35, 50, 49, 60, 70, 91, 80, 65, 55, 70]
    }
  ];

  const options = {
    chart: {
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
      parentHeightOffset: 0,
      sparkline: { enabled: true } // This removes all axes and padding
    },

    stroke: {
      curve: "smooth",
      width: 2,
      colors: ["#8b5cf6"] // Indigo/purple stroke
    },

    dataLabels: {
      enabled: false
    },

    grid: {
      show: false,
      padding: { top: 0, bottom: 0, left: 0, right: 0 }
    },

    xaxis: {
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: { show: false },
      tooltip: { enabled: false }
    },

    yaxis: {
      show: false
    },

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.3,
        opacityTo: 0,
        stops: [0, 90, 100],
        colorStops: [
          {
            offset: 0,
            color: "#8b5cf6",
            opacity: 0.3
          },
          {
            offset: 100,
            color: "#8b5cf6",
            opacity: 0
          }
        ]
      }
    },

    tooltip: {
      enabled: false
    }
  };

  return (
    <div className="bg-white p-6 rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] w-full flex flex-col justify-between overflow-hidden relative">

      <div className="flex-1">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-[#8b5a2b] fill-[#8b5a2b]/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-star"><circle cx="12" cy="12" r="10" /><path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" /></svg>
            </div>
            <span className="text-[#8b5a2b] font-bold text-lg">Bronze</span>
          </div>
          <span className="text-xs font-semibold text-gray-400">April 2025</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-4 mb-2 relative z-10 pl-2">
          <h1 className="text-3xl md:text-[44px] tracking-tight font-extrabold text-[#1b2559]">$124,20</h1>
          <span className="bg-[#e2f8d8] text-[#05cd99] font-bold text-sm px-2.5 py-1 rounded-md mt-1">
            +3.4%
          </span>
        </div>
      </div>

      {/* Chart - Sparkline mode fixes extra borders and margins */}
      <div className="w-full mt-4 -mb-4">
        <Chart
          options={options}
          series={series}
          type="area"
          height={120}
        />
      </div>

    </div>
  );
};

export default SalesCard;