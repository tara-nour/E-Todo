import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ListElement from "./ListElement";
import { useAuth } from "../../context/AuthContext"

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);  
    const { isLoggedIn } = useAuth();
    
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
    <nav
      className={`navbar fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(251,251,253,0.72)] backdrop-blur-[20px] shadow-[0_1px_0_0_rgba(0,0,0,0.1)]'
          : 'bg-[rgba(251,251,253,0.8)] backdrop-blur-[20px] shadow-[0_1px_0_0_rgba(0,0,0,0.04)]'
      }`}
    >
      <div className="navbar-inner max-w-[980px] mx-auto px-6 md:px-8 flex justify-between items-center h-11">
        <Link
          to="/"
          className="logo text-[21px] font-semibold text-[#1d1d1f] no-underline transition-all duration-200 hover:opacity-70"
        >
          Trellux
        </Link>

        <ul className="nav-menu hidden md:flex gap-8 list-none m-0 p-0 items-center">
          <ListElement to="/board">Demo</ListElement>
          <ListElement to="/login">Login</ListElement>
          <ListElement to="/register">Register</ListElement>
            <ListElement to="/dashboard">Dashboard</ListElement>

            {isLoggedIn && (
                <Link to = "/settings">
                <li className="flex items-center">
                    <div className="relative inline-flex items-center justify-center w-6 h-6 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
                    <span className="font-medium text-xs text-gray-600 dark:text-gray-300">JL</span>
                    </div>
                </li>
            </Link>
            )}
        </ul>

        <div
          className="hamburger md:hidden flex flex-col gap-[4px] cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`w-[18px] h-[1px] bg-[#1d1d1f] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
          <span className={`w-[18px] h-[1px] bg-[#1d1d1f] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-[18px] h-[1px] bg-[#1d1d1f] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}></span>
        </div>
      </div>
    </nav>
    );
};

export default Navbar;