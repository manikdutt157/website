import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-b from-indigo-700 to-purple-700 px-6 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo / Brand */}
        <Link to="/home" className="text-white text-2xl font-bold tracking-wide">
          MyApp
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-6">
          <Link
            to="/home"
            className="text-white hover:text-gray-200 transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-white hover:text-gray-200 transition duration-200"
          >
            About
          </Link>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition duration-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
