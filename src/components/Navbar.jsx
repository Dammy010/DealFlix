import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow py-4 px-6">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-green-600">
          DealFlix
        </Link>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <div className="hidden md:flex space-x-4">
          <Link to="/about" className="text-gray-700 hover:text-green-600">
            About
          </Link>
          <Link to="/finder" className="text-gray-700 hover:text-green-600">
            Eco Finder
          </Link>
          <Link to="/movies" className="text-gray-700 hover:text-green-600">
            Movie Picks
          </Link>
        </div>
      </div>

      {isOpen && (
        <div className="mt-4 flex flex-col space-y-2 md:hidden">
          <Link
            to="/about"
            className="text-gray-700 hover:text-green-600"
            onClick={() => setIsOpen(false)}
          >
           About
          </Link>
          <Link
            to="/finder"
            className="text-gray-700 hover:text-green-600"
            onClick={() => setIsOpen(false)}
          >
            Eco Finder
          </Link>
          <Link
            to="/movies"
            className="text-gray-700 hover:text-green-600"
            onClick={() => setIsOpen(false)}
          >
            Movie Picks
          </Link>
        </div>
      )}
    </nav>
  );
}
