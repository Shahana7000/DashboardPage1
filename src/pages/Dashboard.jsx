import Header from "../components/layout/Header";
import SalesCard from "../components/dashboard/SalesCard";
import DoughnutChart from "../components/dashboard/DoughnutChart";
import YearlySalesChart from "../components/dashboard/YearlySalesChart";
import ProgressList from "../components/dashboard/ProgressList";
import Milestone from "../components/dashboard/Milestone";

const Dashboard = () => {
  return (
    <div className="bg-[#f4f7fe] min-h-screen text-[#2b3674] font-sans">
      <Header />

      <div className="p-6 md:p-8 space-y-6">

        <h1 className="text-[32px] font-bold text-[#2b3674] mb-8 tracking-tight">Sales Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 break-words">
          <div className="lg:col-span-2 flex w-full min-w-0">
            <SalesCard />
          </div>
          <div className="lg:col-span-1 flex w-full min-w-0">
            <DoughnutChart />
          </div>
        </div>

        <YearlySalesChart />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 break-words">
          <div className="lg:col-span-2 flex w-full min-w-0">
            <ProgressList />
          </div>
          <div className="lg:col-span-1 flex w-full min-w-0">
            <Milestone />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;