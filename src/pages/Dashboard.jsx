import Header from "../components/layout/Header";
import SalesCard from "../components/dashboard/SalesCard";
import DoughnutChart from "../components/dashboard/DoughnutChart";
import YearlySalesChart from "../components/dashboard/YearlySalesChart";
import ProgressList from "../components/dashboard/ProgressList";
import Milestone from "../components/dashboard/Milestone";

const Dashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="p-6 space-y-6">

        <h1 className="text-2xl font-semibold">Sales Dashboard</h1>

        <div className="grid grid-cols-2 gap-6">
          <SalesCard />
          <DoughnutChart />
        </div>

        <YearlySalesChart />

        <div className="grid grid-cols-2 gap-6">
          <ProgressList />
          <Milestone />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;