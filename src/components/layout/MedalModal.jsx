import { FaTimes } from "react-icons/fa";
import newGoldMedal from "../../assets/new_gold_medal.png";
import halfCircleBg from "../../assets/half_circle_bg.png";

const MedalModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Container */}
            <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">

                {/* Top curved background (Image) */}
                <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none -z-10">
                    <img src={halfCircleBg} alt="Background" className="w-full object-contain" />
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white hover:bg-white/20 p-1 rounded-full transition-colors z-20"
                >
                    <FaTimes className="w-4 h-4" />
                </button>

                {/* Content */}
                <div className="flex flex-col items-center pb-12 px-8 text-center pt-10">

                    {/* Medal Image */}
                    <div className="w-52 h-52 mb-6 relative z-10">
                        <img
                            src={newGoldMedal}
                            alt="Gold Medal"
                            className="w-full h-full object-contain filter drop-shadow-2xl"
                        />
                    </div>

                    {/* Text Content */}
                    <h2 className="text-5xl font-extrabold text-[#0a2540] mb-2 tracking-tight">
                        $50,000
                    </h2>
                    <h3 className="text-2xl font-bold text-[#8b5a2b] mb-4">
                        Gold Medal Achieved
                    </h3>
                    <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                        Incredible work! You've achieved the Gold Medal. Your dedication and hustle are unmatched!
                    </p>

                </div>

            </div>
        </div>
    );
};

export default MedalModal;
