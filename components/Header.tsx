
import React from 'react';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
                <h2 className="text-3xl font-bold text-white">Welcome Back!</h2>
                <p className="text-slate-400 mt-1">Here's your social media performance snapshot.</p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="relative flex-grow sm:flex-grow-0">
                    <input type="text" placeholder="Search..." className="bg-slate-800 text-white w-full sm:w-64 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon />
                    </div>
                </div>
                <button className="p-2 rounded-full hover:bg-slate-700 transition-colors">
                    <BellIcon />
                </button>
                <img src="https://picsum.photos/40/40" alt="User Avatar" className="w-10 h-10 rounded-full" />
            </div>
        </header>
    );
};

export default Header;
