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
      zoom: { enabled: false }
    },

    stroke: {
      curve: "smooth",
      width: 2
    },

    dataLabels: {
      enabled: false
    },

    grid: {
      show: false
    },

    xaxis: {
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false }
    },

    yaxis: {
      show: false
    },

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 90, 100]
      }
    },

    colors: ["#7a5cff"],

    tooltip: {
      enabled: false
    }
  };

  return (
    <div className="bg-gray-100 p-6 rounded-xl border shadow-sm w-full">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-gray-600 font-medium"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-star-icon lucide-circle-star"><circle cx="12" cy="12" r="10"/><path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"/></svg></span>
        <span className="text-sm text-gray-400">April 2025</span>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-5xl font-bold text-blue-900">$124,20</h1>
        <span className="bg-green-100 text-green-600 text-sm px-2 py-1 rounded">
          +3.4%
        </span>
      </div>

      {/* Chart */}
      <Chart
        options={options}
        series={series}
        type="area"
        height={120}
      />

    </div>
  );
};

export default SalesCard;