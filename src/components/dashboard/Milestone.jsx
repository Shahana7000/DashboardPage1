const Milestone = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border-2">
      <h3 className="mb-4">Milestone</h3>

      <div className="flex justify-between items-center">
        <span>Bronze</span>
        <h2 className="text-3xl font-bold">18387</h2>
      </div>

      <div className="mt-6 bg-gray-200 h-3 rounded">
        <div className="bg-blue-500 h-3 w-1/3 rounded"></div>
      </div>

      <div className="flex justify-between text-sm mt-2">
        <span>18K</span>
        <span>25K</span>
        <span>50K</span>
      </div>
    </div>
  );
};

export default Milestone;