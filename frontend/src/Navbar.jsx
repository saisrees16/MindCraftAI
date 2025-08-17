import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="text-2xl font-extrabold tracking-wide">
                    <span className="text-purple-600">Mind</span>
                    <span className="text-white">Craft</span>
                    <span className="text-purple-600">AI</span>
                </Link>

                {/* Links */}
                <div className="space-x-8 hidden md:flex">
                    <Link to="/" className="hover:text-purple-400 transition">Home</Link>
                    <Link to="/features" className="hover:text-purple-400 transition">Features</Link>
                    <Link to="/todo" className="hover:text-purple-400 transition">To-Do</Link>
                    <Link to="/about" className="hover:text-purple-400 transition">About</Link>
                </div>

                {/* Auth Buttons */}
                <div className="space-x-4 hidden md:flex">
                    <Link
                        to="/login"
                        className="border border-purple-600 px-4 py-2 rounded hover:bg-purple-400 hover:text-gray-900 transition"
                    >
                        Login
                    </Link>
                    <Link
                        to="/signup"
                        className="bg-purple-600 text-gray-900 px-4 py-2 rounded hover:bg-purple-400 transition"
                    >
                        Sign Up
                    </Link>
                </div>

                {/* Mobile Menu Placeholder */}
                <div className="md:hidden text-green-400 text-2xl cursor-pointer">
                    ☰
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
