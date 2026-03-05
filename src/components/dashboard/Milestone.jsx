const Milestone = () => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] w-full">
      <h3 className="mb-6 font-bold text-[#1b2559] text-lg">Milestone</h3>

      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2 border border-orange-200 bg-orange-50 px-3 py-1.5 rounded-full">
          <div className="text-[#8b5a2b] fill-[#8b5a2b]/20 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-star"><circle cx="12" cy="12" r="10" /><path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" /></svg>
          </div>
          <span className="text-[#8b5a2b] font-extrabold text-sm ml-1.5">Bronze</span>
        </div>
        <h2 className="text-3xl lg:text-[44px] tracking-tight font-extrabold text-[#1b2559]">18387</h2>
      </div>

      <div className="border-t border-gray-100 mb-8 w-full"></div>

      <div className="relative pt-6">

        {/* Medal Icons aligned top */}
        <div className="absolute top-0 left-0 w-full flex justify-between px-2 -mt-[22px]">
          <div className="flex flex-col items-center">
            <div className="text-[#8b5a2b] fill-[#8b5a2b]/20 flex items-center bg-white rounded-full shadow-sm p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-star"><circle cx="12" cy="12" r="10" /><path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" /></svg>
            </div>
            <span className="text-[11px] font-bold text-[#8b5a2b] mt-1">Bronze</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-gray-400 fill-gray-200 flex items-center bg-white rounded-full shadow-sm p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-star"><circle cx="12" cy="12" r="10" /><path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" /></svg>
            </div>
            <span className="text-[11px] font-bold text-gray-400 mt-1">Silver</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-yellow-500 fill-yellow-500/20 flex items-center bg-white rounded-full shadow-sm p-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-star"><circle cx="12" cy="12" r="10" /><path d="M11.051 7.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.867l-1.156-1.152a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" /></svg>
            </div>
            <span className="text-[11px] font-bold text-yellow-500 mt-1">Gold</span>
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="bg-[#f4f7fe] h-3.5 rounded-full relative mt-9">
          {/* Active Fill */}
          <div className="bg-[#8b5cf6] h-full w-[25%] rounded-l-full relative">
            {/* Slider Thumb */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-[#8b5cf6] border-[3px] border-white rounded-full shadow-md"></div>
          </div>
        </div>

        {/* Labels below */}
        <div className="flex justify-between text-sm font-bold text-[#4318ff] mt-3 px-1">
          <span>18K</span>
          <span>25K</span>
          <span>50K</span>
        </div>
      </div>
    </div>
  );
};

export default Milestone;