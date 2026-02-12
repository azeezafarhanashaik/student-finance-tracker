import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Savings from "./pages/Savings";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";

import logo from "./assets/dollar.png";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">

        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 shadow-sm border-b border-yellow-500
">


          {/* Left Logo + Name */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="logo" className="w-10 h-10" />
              <h1 className="text-2xl font-bold text-yellow-600 hover:text-yellow-700 transition">
                SaveMate
              </h1>
            </Link>

          </div>

          {/* Center Tabs */}
          <div className="flex gap-8 font-semibold text-gray-700">

            <Link to="/" className="relative transition duration-300 hover:text-yellow-600 hover:drop-shadow-[0_0_6px_rgba(234,179,8,0.8)]">
              Dashboard
            </Link>

            <Link to="/transactions" className="relative transition duration-300 hover:text-yellow-600 hover:drop-shadow-[0_0_6px_rgba(234,179,8,0.8)]"
            >
              Transactions
            </Link>

            <Link to="/savings" className="relative transition duration-300 hover:text-yellow-600 hover:drop-shadow-[0_0_6px_rgba(234,179,8,0.8)]">
              Savings
            </Link>

            <Link to="/analytics" className="relative transition duration-300 hover:text-yellow-600 hover:drop-shadow-[0_0_6px_rgba(234,179,8,0.8)]">
              Analytics
            </Link>

            <Link to="/profile" className="relative transition duration-300 hover:text-yellow-600 hover:drop-shadow-[0_0_6px_rgba(234,179,8,0.8)]">
              Profile
            </Link>

          </div>


        </nav>

        {/* Pages */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/savings" element={<Savings />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;
