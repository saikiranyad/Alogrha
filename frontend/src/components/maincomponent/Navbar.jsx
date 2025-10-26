import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center bg-gray-800 text-white px-6 py-3">
      <Link to="/" className="text-lg font-semibold">AlgoHire Webhook Relay</Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span>{user.username}</span>
            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Register</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
