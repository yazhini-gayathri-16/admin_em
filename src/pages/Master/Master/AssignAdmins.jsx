import React, { useState } from 'react';
import AdminProjectList from './AdminProjectList';
import ManageAdminList from './ManageAdminList';

const AssignAdmins = () => {
    const [view, setView] = useState('projects');
    const [selectedProject, setSelectedProject] = useState(null);

    const handleManageAdmins = (project) => {
        setSelectedProject(project);
        setView('admins');
    };

    const handleBack = () => {
        setView('projects');
        setSelectedProject(null);
    };

    if (view === 'admins') {
        return <ManageAdminList
            selectedProject={selectedProject}
            onBack={handleBack}
            isFromNewProject={false}  // Skip button won't show
        />;
    }

    return <AdminProjectList onManageAdmins={handleManageAdmins} />;
};

export default AssignAdmins;
