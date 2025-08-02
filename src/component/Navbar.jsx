import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex justify-center">
      <nav className="w-[50%] h-16 bg-gradient-to-r from-blue-400 to-blue-600 shadow-md flex items-center justify-center rounded-full mt-4">
        <div className="space-x-8 text-white text-lg font-semibold">
          <Link
            to="/"
            className="hover:text-yellow-300 transition duration-300 ease-in-out"
          >
            Gautam
          </Link>
          <Link
            to="/Raj"
            className="hover:text-yellow-300 transition duration-300 ease-in-out"
          >
            Raj
          </Link>
          <Link
            to="/Asu"
            className="hover:text-yellow-300 transition duration-300 ease-in-out"
          >
            Ashu
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
