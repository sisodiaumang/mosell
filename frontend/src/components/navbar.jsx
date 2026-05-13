// src/components/navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "./ThemeContext";
import { useAuth } from "../contexts/AuthContext";
import { FaUser } from "react-icons/fa";
import "./navbar.css";
import PillNav from "./pillnav";

const Navbar = () => {
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();
    const { user } = useAuth(); // ✅ Get user from AuthContext
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const pillNavBaseColor = theme === "light" ? "#000000" : "#F9F7F7";
    const pillNavPillColor = theme === "light" ? "#ffffff" : "#3F72AF";
    const pillNavPillTextColor = theme === "light" ? "#000000" : "#F9F7F7";

    return (
        <div
            className={`navbar position-sticky flex flex-row transition-shadow duration-300 ease-in-out
                        ${isScrolled ? "shadow-md bg-opacity-95 backdrop-blur-sm" : ""}`}
            data-theme={theme === "light" ? "lightTheme" : "darkTheme"}
        >
            <div className="navbar-start">
                <div className="dropdown">
                    <div
                        tabIndex={0}
                        role="button"
                        className="btn btn-ghost lg:hidden text-dark-blue dark:text-light-background hover:bg-light-blue-gray focus:bg-light-blue-gray active:bg-light-blue-gray-darker dark:hover:bg-darker-blue dark:focus:bg-darker-blue dark:active:bg-dark-blue"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 text-base-content rounded-box z-[1] mt-3 w-52 p-2 shadow"
                    >
                        <li><Link to="/" className="font-bold">Home</Link></li>
                        <li><Link to="/about" className="font-bold">About</Link></li>
                        <li><Link to="/services" className="font-bold">Services</Link></li>
                        <li><Link to="/contact" className="font-bold">Contact</Link></li>
                    </ul>
                </div>
                <Link to="/" className="font-bold text-xl text-[#112D4E] dark:text-[#F9F7F7]">
                    Mosell
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <PillNav
                    className="self-center"
                    items={[
                        { label: "Home", href: "/" },
                        { label: "About", href: "/about" },
                        { label: "Services", href: "/services" },
                        { label: "Contact", href: "/contact" },
                    ]}
                    activeHref={location.pathname}
                    ease="power2.easeOut"
                    baseColor={pillNavBaseColor}
                    pillColor={pillNavPillColor}
                    hoveredPillTextColor="#ffffff"
                    pillTextColor={pillNavPillTextColor}
                />
            </div>

            <div className="navbar-end flex items-center gap-2">
                {/* Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full bg-[#DBE2EF] text-[#112D4E] dark:bg-[#3F72AF] dark:text-[#F9F7F7] focus:outline-none focus:ring-2 focus:ring-[#3F72AF] transition-colors duration-300"
                    aria-label="Toggle theme"
                >
                    {theme === "light" ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708"/>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278"/>
                        </svg>
                    )}
                </button>
                
                {/* User Profile or Sign Up Button */}
                {user ? (
                    <Link 
                        to="/profile" 
                        className="flex items-center gap-2 btn1"
                    >
                        <FaUser className="w-4 h-4" />
                        <span className="hidden sm:inline">Profile</span>
                    </Link>
                ) : (
                    <Link to="/login" className="btn1">
                        Sign Up
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;