import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './HomePage';
import Features from './Features';
import Navbar from './Navbar';
const ThemeContext = React.createContext();
export default function App() {
    const [theme, setTheme] = useState('light');
    useEffect(() => {
        // Check if the user prefers dark mode
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (prefersDark) {
            setTheme('dark');
        } else {
            setTheme('light');
        }

        // Optional: listen for changes in system theme preference
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = (e) => {
            setTheme(e.matches ? 'dark' : 'light');
        };
        mediaQuery.addEventListener('change', handleChange);

        // Cleanup listener on unmount
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);
    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    // Add this to prevent flash of wrong theme
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <Router>
                <div className={`transition-all duration-500 ${
                    theme === 'dark' ? 'dark bg-gray-900' : 'bg-white'
                }`}>
                    <Navbar theme={theme} toggleTheme={toggleTheme} />
                    <Routes>
                        <Route path="/" element={<Home theme={theme} />} />
                        <Route path="/features" element={<Features theme={theme} />} />
                    </Routes>
                </div>
            </Router>
        </ThemeContext.Provider>
    );
}