"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-black text-white shadow-md z-50">
      <div className="w-full px-6 py-4 flex items-center justify-between">
        {/* Brand with Image Icon */}
        <div className="flex items-center space-x-2 text-2xl font-extrabold tracking-wide">
          <img
            src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEwL3JtNDY3LWhlYXJ0LTAwMV8xLnBuZw.png"
            alt="DonorConnect Icon"
            className="w-8 h-8 object-contain"
          />
          <Link href="/" className="hover:text-yellow-400">
            DonorConnect
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-lg font-medium">
          {["Home", "About", "Students", "Donate", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
              className="hover:text-yellow-400 transition-colors"
            >
              {item}
            </Link>
          ))}
          <Link href="/login" className="hover:text-yellow-400 font-semibold">
            Login/Register
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col space-y-1 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-transform ${
              isOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform ${
              isOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <nav className="flex flex-col space-y-3 px-6 py-4 font-medium text-lg">
            {["Home", "About", "Students", "Donate", "Contact"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                className="hover:text-yellow-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}
            <Link
              href="/login"
              className="hover:text-yellow-400 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Login/Register
            </Link>
          </nav>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
