import { FaBell, FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <div className="bg-gradient-to-r from-blue-400 to-indigo-400 text-white flex justify-between items-center px-6 py-3">
      <h1 className="font-semibold">EmpMonitor</h1>

      <div className="flex gap-4 text-xl">
        <FaBell />
        <FaUserCircle />
      </div>
    </div>
  );
};

export default Header;