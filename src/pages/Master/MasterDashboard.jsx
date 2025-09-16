import React, { useState, useEffect } from 'react';
import Header from './Master/Header';
import Sidebar from './Master/Sidebar';
import Dashboard from './Master/Dashboard';
import NewProject from './Master/NewProject';
import AssignAdmins from './Master/AssignAdmins';
import ManageForms from './Master/ManageForms';
import ManageEvaluation from './Master/ManageEvaluation';
import Events from './Master/Events';
import AddAdmin from './Master/AddAdmin';
import seedAdmins from '../../seedAdmins';

const pageComponents = {
    'dashboard': (props) => <Dashboard {...props} />,
    'new-project': NewProject,
    'assign-admins': AssignAdmins,
    'manage-forms': ManageForms,
    'manage-evaluation': ManageEvaluation,
    'manage-ai-evaluation': () => <div className="text-center p-8 text-gray-500">Manage AI Evaluation Page</div>,
    'events': Events,
    'add-admin': AddAdmin,
};

export default function MasterDashboard() {
    const [activeLink, setActiveLink] = useState('dashboard');
    const [sidebarExpanded, setSidebarExpanded] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const ActivePageComponent = pageComponents[activeLink] || (() => <div>Page not found</div>);

    // Mobile detection
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    // Call the seedAdmins function when the app loads
    useEffect(() => {
        // Seed admin data with profile pictures
        if (typeof seedAdmins === 'function') {
            seedAdmins()
                .then(admins => {
                    console.log('Admin data initialized successfully');
                })
                .catch(error => {
                    console.error('Error initializing admin data:', error);
                });
        }
    }, []); // Empty dependency array ensures this only runs once

        return (
            <div className="min-h-screen bg-background font-sans overflow-x-hidden w-full max-w-full">
                <Header onToggleSidebar={toggleSidebar} isMobile={isMobile} className="bg-primary" />
                <div className={`${isMobile ? 'block' : 'flex gap-5 p-5'} w-full max-w-full`}>
                    <Sidebar
                        activeLink={activeLink}
                        setActiveLink={setActiveLink}
                        isExpanded={sidebarExpanded}
                        setIsExpanded={setSidebarExpanded}
                        isMobile={isMobile}
                        isOpen={sidebarOpen}
                        setIsOpen={setSidebarOpen}
                    />
                    <main
                        className={`
                            ${isMobile ? 'p-4' : 'flex-1 p-6'}
                            bg-white shadow-lg
                            ${isMobile ? 'mx-4 my-4 rounded-xl' : 'rounded-2xl'}
                        `}
                        style={{
                            minHeight: isMobile ? 'calc(100vh - 140px)' : 'calc(100vh - 140px)',
                            width: '100%',
                            maxWidth: '100%'
                        }}
                    >
                        <ActivePageComponent setActiveLink={setActiveLink} />
                    </main>
                </div>
            </div>
        );
}
