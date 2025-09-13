// components/Dashboard/MyAccounts.jsx
const MyAccounts = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <div className="flex justify-between mb-4">
        <h3 className="text-lg font-semibold">My Accounts</h3>
        <button className="text-indigo-600 text-sm">See all</button>
      </div>
      <div className="bg-gradient-to-r from-purple-400 to-indigo-500 text-white p-6 rounded-xl mb-4">
        <h4 className="text-xl font-bold">Checking</h4>
        <p className="text-2xl font-semibold mt-2">$120,544</p>
        <p className="text-sm mt-1">**** 1234</p>
      </div>
      <div className="flex gap-4 justify-around text-sm">
        <button>Transfer</button>
        <button>Freeze</button>
        <button>Analytics</button>
        <button>More</button>
      </div>
    </div>
  );
};

export default MyAccounts;
