import { useState } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";
import MedalModal from "./MedalModal";

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="bg-[#6b85ff] text-white flex justify-between items-center px-6 py-3 shadow-md">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-half"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="M12 22V2" /></svg>
          <h1 className="font-semibold tracking-wide ml-1">EmpMonitor</h1>
        </div>

        <div className="flex gap-5 text-[22px]">
          <FaBell
            className="cursor-pointer hover:text-white/80 transition-colors mt-0.5"
            onClick={() => setIsModalOpen(true)}
          />
          <FaUserCircle className="cursor-pointer hover:text-blue-100 transition-colors" />
        </div>
      </div>

      <MedalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Header;