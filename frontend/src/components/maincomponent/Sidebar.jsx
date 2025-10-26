import React from "react";
import {
  FiHome,
  FiLink,
  FiActivity,
  FiFileText,
  FiHeart,
  FiLogIn,
  FiUser,
} from "react-icons/fi";

const Sidebar = ({ active, setActive, isLoggedIn, setIsLoggedIn }) => {
  const menus = [
    { name: "Dashboard", icon: <FiHome /> },
    { name: "Webhooks", icon: <FiLink /> },
    { name: "Events", icon: <FiActivity /> },
    { name: "Delivery Logs", icon: <FiFileText /> },
    { name: "System Health", icon: <FiHeart /> },
  ];

  return (
    <div className="w-64 h-screen bg-gray-100 border-r border-gray-300 flex flex-col justify-between">
      {/* --- Top Section --- */}
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-900">AlgoHire</h1>
        <h2 className="text-sm text-gray-500 mb-6">Webhook Relay</h2>

        <ul className="space-y-2">
          {menus.map((item) => (
            <li
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                active === item.name
                  ? "bg-indigo-600 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* --- Bottom User Section --- */}
      <div className="p-6 border-t border-gray-300 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-800 font-semibold">
            <FiUser className="text-lg" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              {isLoggedIn ? "John Doe" : "Guest"}
            </p>
            <p className="text-xs text-gray-500">
              {isLoggedIn ? "User" : "Not logged in"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsLoggedIn(!isLoggedIn)}
          className="p-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white"
          title={isLoggedIn ? "Logout" : "Login"}
        >
          <FiLogIn />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
