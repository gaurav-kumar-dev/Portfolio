import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Project", path: "/project" },
  ];

  return (
    <nav
      className={`w-full px-6 py-4 flex items-center justify-between transition-colors duration-300 ${
        isDark ? "bg-gray-950 text-white" : "bg-white text-black"
      }`}
    >
      {/* Logo */}
      <div
        className={`font-mic text-2xl border-b-2 border-transparent transition ${
          isDark ? "hover:border-white" : "hover:border-black"
        }`}
      >
        Gaurav Kumar
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`font-mic border-b-2 border-transparent transition ${
              isDark
                ? "hover:border-white"
                : "hover:border-black"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Button */}
        <button
          onClick={toggleTheme}
          className={`p-2 rounded-md transition ${
            isDark
              ? "bg-gray-800 hover:bg-gray-700"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {isDark ? (
            <Moon size={18} />
          ) : (
            <Sun size={18} />
          )}
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`absolute top-16 left-0 w-full flex flex-col items-center gap-4 py-6 shadow-md md:hidden transition-all ${
            isDark ? "bg-gray-900 text-white" : "bg-white text-black"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`font-mic border-b-2 border-transparent transition ${
                isDark
                  ? "hover:border-white"
                  : "hover:border-black"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}