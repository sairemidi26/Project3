import React, { useState } from "react";
import {
  FiChevronDown,
  FiMenu,
  FiX,
} from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="border-b border-gray-100 bg-white">
      <nav className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-6 lg:px-14">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-[18px] font-bold text-[#17171c]"
          onClick={closeMenu}
        >
          <span className="text-xl text-[#5938df]">✺</span>
          Sparkly
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="nav-link">
            Home
          </a>

          <a href="#about" className="nav-link">
            About us
          </a>

          <a href="#courses" className="nav-link flex items-center gap-1">
            Courses
            <FiChevronDown size={13} />
          </a>

          <a href="#mentors" className="font-medium text-[#5938df]">
            Mentors
          </a>

          <a href="#blogs" className="nav-link">
            Blogs
          </a>

          <a href="#contact" className="nav-link">
            Contact us
          </a>
        </div>

        {/* Register Button */}
        <button className="hidden rounded-full bg-[#5938df] px-6 py-3 text-[11px] font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4827ce] hover:shadow-lg md:block">
          Register now
        </button>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#5938df] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            <a href="#home" className="nav-link" onClick={closeMenu}>
              Home
            </a>

            <a href="#about" className="nav-link" onClick={closeMenu}>
              About us
            </a>

            <a href="#courses" className="nav-link" onClick={closeMenu}>
              Courses
            </a>

            <a
              href="#mentors"
              className="text-[#5938df]"
              onClick={closeMenu}
            >
              Mentors
            </a>

            <a href="#blogs" className="nav-link" onClick={closeMenu}>
              Blogs
            </a>

            <a href="#contact" className="nav-link" onClick={closeMenu}>
              Contact us
            </a>

            <button className="w-fit rounded-full bg-[#5938df] px-5 py-3 text-sm text-white">
              Register now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;