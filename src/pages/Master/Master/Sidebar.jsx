import React from 'react';
import NavLink from './NavLink';
import { DashboardIcon, NewProjectIcon, AssignAdminsIcon, ManageFormsIcon, ManageEvaluationIcon, ManageAiEvaluationIcon, EventsIcon, LogoutIcon, ChevronLeftIcon } from './Icons';

const Sidebar = ({ activeLink, setActiveLink, isExpanded, setIsExpanded, isMobile, isOpen, setIsOpen }) => {
    const toggleSidebar = () => {
        if (isMobile) {
            setIsOpen(!isOpen);
        } else {
            setIsExpanded(!isExpanded);
        }
    };

    const navItems = [
        { id: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
        { id: 'new-project', icon: <NewProjectIcon />, label: 'New project' },
        { id: 'assign-admins', icon: <AssignAdminsIcon />, label: 'Assign admins' },
        { id: 'manage-forms', icon: <ManageFormsIcon />, label: 'Manage forms' },
        { id: 'manage-evaluation', icon: <ManageEvaluationIcon />, label: 'Manage evaluation' },
        { id: 'manage-ai-evaluation', icon: <ManageAiEvaluationIcon />, label: 'Manage AI evaluation' },
        { id: 'events', icon: <EventsIcon />, label: 'Events' },
    ];

    return (
        <aside
            className={`
                ${isMobile 
                    ? `fixed top-0 left-0 z-30 w-64 h-full transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`
                    : `${isExpanded ? 'w-64' : 'w-20'}`
                } 
                bg-primary border-2 border-secondary text-white flex flex-col p-4 transition-all duration-300 z-30 font-bold shadow-xl
            `}
            style={{
                borderRadius: isMobile ? '0' : '20px',
                boxShadow: isMobile ? 'none' : '0 10px 30px rgba(0, 0, 0, 0.3)',
                minHeight: isMobile ? '100vh' : 'calc(100vh - 100px)'
            }}
        >
                {!isMobile && (
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={toggleSidebar}
                            className="bg-slate-700 rounded-full p-2 text-white hover:bg-slate-600 transition-transform duration-300 shadow-lg"
                            style={{ transform: isExpanded ? 'rotate(0deg)' : 'rotate(180deg)' }}
                        >
                            <ChevronLeftIcon />
                        </button>
                    </div>
                )}
                
                <div className={isMobile ? "mt-4" : "mt-8"}></div>
            <nav className="flex-1 space-y-2">
                {navItems.map(item => (
                    <NavLink
                        key={item.id}
                        icon={item.icon}
                        isActive={activeLink === item.id}
                        onClick={(e) => { e.preventDefault(); setActiveLink(item.id); if (isMobile) setIsOpen(false); }}
                        isExpanded={isExpanded}
                        isMobile={isMobile}
                        className={
                            activeLink === item.id
                                ? 'bg-secondary text-white rounded-xl shadow border border-secondary'
                                : 'hover:bg-secondary hover:text-white rounded-xl'
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="mt-auto">
                <div className="relative group">
                    <button className={`flex items-center ${(isMobile || isExpanded) ? 'space-x-3' : 'justify-center'} px-4 py-3 rounded-xl w-full bg-button text-white font-bold border border-secondary hover:bg-primary hover:text-secondary transition-colors duration-200`}>
                        <LogoutIcon />
                        {(isMobile || isExpanded) && <span>Logout</span>}
                    </button>
                    {!(isMobile || isExpanded) && (
                        <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-3 px-3 py-2 bg-primary text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                            Logout
                            <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-r-4 border-r-primary"></div>
                        </div>
                    )}
                </div>
            </div>

        </aside>
    );
};

export default Sidebar;