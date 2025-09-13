// src/components/Sidebar/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Account Creation', path: '/account-creation' },
  { name: 'Nominee Details', path: '/nominee-details' },
  { name: 'Joint Holder Details', path: '/joint-holder-details' },
  { name: 'Introduced By', path: '/introduced-by' },
  { name: "Guardian's Details", path: '/guardians-details' },
  { name: "Operator Details", path: '/operators-details' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-64 bg-white shadow-md p-4 flex flex-col justify-between h-screen">
      <div>
        <h1 className="text-xl font-bold mb-6 text-indigo-600">Lokmanya</h1>
        <ul className="space-y-2 text-sm">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`block px-4 py-2 rounded hover:bg-indigo-100 hover:text-indigo-700 ${
                  location.pathname === item.path ? 'bg-indigo-100 text-indigo-700 font-semibold' : ''
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* <div>
        <p className="text-sm text-gray-500"></p>
      </div> */}
    </div>
  );
};

export default Sidebar;
