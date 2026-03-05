const users = [
  { name: "Jose Stockham", value: 15 },
  { name: "Leota Dilliard", value: 25 },
  { name: "Mitsue Tollner", value: 25 },
  { name: "Jose Stockham", value: 45 },
  { name: "Ak Live", value: 65 }
];

const ProgressList = () => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.02)] w-full">
      <h3 className="mb-6 font-bold text-[#1b2559] text-lg">Title</h3>

      <div className="space-y-6 mt-4">
        {users.map((user, i) => (
          <div key={i} className="flex items-center gap-4">
            <p className="text-xs font-bold text-[#a3aed0] w-24 text-right truncate">{user.name}</p>
            <div className="bg-[#f4f7fe] h-3.5 rounded-full flex-1 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] h-full rounded-full transition-all duration-500"
                style={{ width: `${user.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressList;