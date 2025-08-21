import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi"; 
import logo from "../assets/logo.png";

const navItems = [
  { name: "HOME", path: "/" },
  { name: "PRODUCTS & SERVICES", path: "/products&services" },
  { name: "CASE STUDIES", path: "/case-studies" },
  { name: "RESEARCH", path: "/research" },
  { name: "BLOG", path: "/blog" },
  { name: "CONTACT US", path: "/contact-us" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full bg-white shadow-sm px-6 py-4 flex items-center justify-between"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2">
        <img src={logo} alt="Fortune Robotics Logo" className="h-12 w-auto" />
        <span className="font-light tracking-widest">
          FORTUNE<span className="font-normal">ROBOTICS</span>
        </span>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex">
        <ul className="flex items-center space-x-8 text-sm font-light tracking-wide">
          {navItems.map((item, idx) => (
            <motion.li
              key={idx}
              whileHover={{ scale: 1.05, color: "#080808" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `cursor-pointer transition-colors ${isActive ? "font-bold text-black" : "hover:text-gray-600"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <HiX /> : <HiMenu />}
      </button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-16 left-0 w-full bg-white shadow-md lg:hidden"
          >
            <ul className="flex flex-col space-y-4 px-6 py-4 text-sm font-light tracking-wide">
              {navItems.map((item, idx) => (
                <li key={idx}>
                  <NavLink
                    to={item.path}
                    onClick={() => setMenuOpen(false)} 
                    className={({ isActive }) =>
                      `block py-2 cursor-pointer transition-colors ${isActive ? "font-bold text-black" : "hover:text-gray-600"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;