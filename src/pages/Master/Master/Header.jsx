import React from 'react';
import { BellIcon } from './Icons';

const Header = ({ onToggleSidebar, isMobile }) => (
    <header 
        className="bg-primary p-4 flex justify-between items-center text-white"
        style={{ 
            height: '60px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}
    >
        <div className="flex items-center space-x-4">
            {isMobile && (
                <button 
                    onClick={onToggleSidebar}
                    className="p-2 rounded-lg hover:bg-slate-700 md:hidden"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            )}
            <h1 className="text-lg md:text-xl font-bold truncate">Event Management System</h1>
        </div>
        <div className="flex items-center space-x-2 md:space-x-4">
            <BellIcon />
            <span className="hidden sm:inline">Priyanka</span>
            <img src={`https://placehold.co/32x32/E2E8F0/475569?text=P`} alt="User Avatar" className="w-6 h-6 md:w-8 md:h-8 rounded-full" />
        </div>
    </header>
);

export default Header;

