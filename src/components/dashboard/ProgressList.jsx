const users = [
  { name: "Jane Stockham", value: 30 },
  { name: "Leslie Blair", value: 40 },
  { name: "Minsu Teller", value: 25 },
  { name: "Jodi Stockham", value: 55 },
  { name: "A Live", value: 45 }
];

const ProgressList = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border-2">
      <h3 className="mb-4">Title</h3>

      {users.map((user, i) => (
        <div key={i} className="mb-3">
          <p className="text-sm">{user.name}</p>
          <div className="bg-gray-200 h-2 rounded">
            <div
              className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded"
              style={{ width: `${user.value}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressList;