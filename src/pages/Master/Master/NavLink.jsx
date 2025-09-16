import React from 'react';

const NavLink = ({ icon, children, isActive, onClick, isExpanded, isMobile }) => (
    <div className="relative group">
        <a
            href="#"
            onClick={onClick}
            className={`flex items-center ${(isMobile || isExpanded) ? 'space-x-3' : 'justify-center'} px-4 py-3 rounded-lg transition-colors duration-200 ${isActive ? 'bg-slate-700 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`}
        >
            <div className={(isMobile || isExpanded) ? '' : 'mx-auto'}>{icon}</div>
            {(isMobile || isExpanded) && <span>{children}</span>}
        </a>
        {!(isMobile || isExpanded) && (
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                {children}
                <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-r-4 border-r-gray-900"></div>
            </div>
        )}
    </div>
);

export default NavLink;
