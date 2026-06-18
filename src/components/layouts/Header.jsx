
import {
  BsPersonAdd,
  BsCart3,
  BsSearch,
} from "react-icons/bs";

const Header = () => {
  return (
    <header className="bg-slate-200 shadow-md">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between px-4 py-3 gap-4">

        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 cursor-pointer">
          STORE FRONT
        </div>

        {/* Navigation */}
        <nav className="flex gap-6 font-medium">
          <a href="/" className="hover:text-blue-600 transition">
            Home
          </a>
          <a href="/services" className="hover:text-blue-600 transition">
            Services
          </a>
          <a href="/about" className="hover:text-blue-600 transition">
            About Us
          </a>
          <a href="/contact" className="hover:text-blue-600 transition">
            Contact Us
          </a>
        </nav>

        {/* Search Bar */}
        <div className="w-full lg:w-1/3">
          <div className="flex items-center bg-white border rounded-lg overflow-hidden">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full px-4 py-2 outline-none"
            />
            <button className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600">
              <BsSearch />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            <BsPersonAdd />
            Login
          </button>

          <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
            <BsCart3 />
            Cart
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;