import React, { useState, useEffect } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import NewProject from './NewProject';
import AssignAdmins from './AssignAdmins';
import ManageForms from './ManageForms';
import ManageEvaluation from './ManageEvaluation';
import Events from './Events';
import AddAdmin from './AddAdmin';
import seedAdmins from '../seedAdmins';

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

export default function App() {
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
        seedAdmins()
            .then(admins => {
                console.log('Admin data initialized successfully');
            })
            .catch(error => {
                console.error('Error initializing admin data:', error);
            });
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
