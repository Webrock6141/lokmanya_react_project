import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import '../index.css';

export default function Dashboard() {
  const chartData = [
    { name: 'Jan', balance: 2400 },
    { name: 'Feb', balance: 2210 },
    { name: 'Mar', balance: 2290 },
    { name: 'Apr', balance: 2000 },
    { name: 'May', balance: 2181 },
    { name: 'Jun', balance: 2500 },
    { name: 'Jul', balance: 2100 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-soft font-sans">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-semibold">Welcome, MohammadKaif</h2>
            <p className="text-sm text-gray-500">UDYAMBAGH</p>
          </div>
          <div className="flex gap-4 items-center">
            {/* <input
              type="text"
              placeholder="Search anything..."
              className="border rounded px-4 py-2"
            /> */}
            <button className="bg-primary text-white px-4 py-2 rounded">
              Transfer Money
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-tr from-purple-100 to-purple-300 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-dark">Lokmanya Banking</h3>
          <p className="text-sm text-gray-700 mt-2">
            Open a checking account today and experience a solution tailored to
            your business needs.
          </p>
          <button className="mt-4 px-4 py-2 bg-dark text-white hover:text-blue-600 rounded">
            Learn More
          </button>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded shadow p-4">
            <h4 className="text-gray-500 text-sm">Total Revenue</h4>
            <p className="text-xl font-bold text-dark">
              ₹124,780.00{' '}
              <span className="text-green-500 text-sm">+20%</span>
            </p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h4 className="text-gray-500 text-sm">Total Expense</h4>
            <p className="text-xl font-bold text-dark">
              -₹112,456.00{' '}
              <span className="text-red-500 text-sm">-5%</span>
            </p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <h4 className="text-gray-500 text-sm">Total Profit</h4>
            <p className="text-xl font-bold text-dark">
              ₹20,150.55{' '}
              <span className="text-green-500 text-sm">+12%</span>
            </p>
          </div>
        </section>

        {/* My Accounts + Chart */}
        <section className="grid grid-cols-2 gap-4">
          {/* Account Card */}
          <div className="bg-gradient-to-tr from-indigo-400 to-purple-500 text-white p-6 rounded-xl relative">
            <h4 className="text-lg">My Account</h4>
            <p className="text-3xl font-bold mt-2">₹120,544</p>
            <p className="text-sm mt-1">**** 1234</p>
            <div className="flex gap-4 mt-4">
              <button className="bg-white text-dark px-3 py-1 rounded text-sm">
                Transfer
              </button>
              <button className="bg-white text-dark px-3 py-1 rounded text-sm">
                Freeze
              </button>
              <button className="bg-white text-dark px-3 py-1 rounded text-sm">
                Analytics
              </button>
            </div>
          </div>

          {/* Graph */}
          <div className="bg-white rounded shadow p-4">
            <h4 className="text-gray-500 text-sm mb-2">Ascendia Balance</h4>
            <p className="text-xl font-bold text-dark">
              ₹72,858.00{' '}
              <span className="text-green-500 text-sm">+12%</span>
            </p>
            <div className="h-48 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="balance"
                    stroke="#4f46e5"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
