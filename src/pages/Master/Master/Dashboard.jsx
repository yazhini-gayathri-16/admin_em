import React, { useState, useEffect } from 'react';
import { PlusIcon } from './Icons';
import { db } from '../../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import ManageAdminList from './ManageAdminList';
import ProjectCard from './ProjectCard';
import ProjectDetails from './ProjectDetails';

const Dashboard = ({ setActiveLink }) => {
    const [projects, setProjects] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [activeProject, setActiveProject] = useState(null);
    const [showManageAdmin, setShowManageAdmin] = useState(false);
    const [selectedProjectForAdmin, setSelectedProjectForAdmin] = useState(null);
    const [selectedProjectForDetails, setSelectedProjectForDetails] = useState(null);
    const [showProjectDetails, setShowProjectDetails] = useState(false);

    useEffect(() => {
        const fetchProjects = async () => {
            const snapshot = await getDocs(collection(db, 'projects'));
            const projectList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setProjects(projectList);
            if (projectList.length > 0) setActiveProject(projectList[0].id);
        };

        const fetchAdmins = async () => {
            const snapshot = await getDocs(collection(db, 'admins'));
            setAdmins(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        };

        fetchProjects();
        fetchAdmins();
    }, []);

    const handleAddNew = () => {
        setActiveLink('new-project');
    };

    const handleAssignAdminToProject = (project) => {
        setSelectedProjectForAdmin(project);
        setShowManageAdmin(true);
    };

    const handleBackFromAdminAssignment = () => {
        setShowManageAdmin(false);
        setSelectedProjectForAdmin(null);
        // Refresh projects to show updated admin assignments
        const fetchProjects = async () => {
            const snapshot = await getDocs(collection(db, 'projects'));
            const projectList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setProjects(projectList);
        };
        fetchProjects();
    };

    const handleProjectClick = (project) => {
        setSelectedProjectForDetails(project);
        setShowProjectDetails(true);
    };

    const handleBackFromProjectDetails = () => {
        setShowProjectDetails(false);
        setSelectedProjectForDetails(null);
    };

    // If showing project details
    if (showProjectDetails && selectedProjectForDetails) {
        return (
            <ProjectDetails
                project={selectedProjectForDetails}
                onBack={handleBackFromProjectDetails}
                admins={admins}
            />
        );
    }

    // If showing the manage admin interface for a specific project
    if (showManageAdmin && selectedProjectForAdmin) {
        return (
            <ManageAdminList
                selectedProject={selectedProjectForAdmin}
                onBack={handleBackFromAdminAssignment}
                isFromNewProject={false}
            />
        );
    }

    // Group projects into rows of 3
    const projectRows = [];
    for (let i = 0; i < projects.length; i += 3) {
        projectRows.push(projects.slice(i, i + 3));
    }

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 space-y-4 sm:space-y-0">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">DASHBOARD</h2>
                </div>
                <div className="flex space-x-4">
                    <button
                        onClick={handleAddNew}
                        className="bg-slate-800 text-white font-semibold py-2 px-3 sm:px-4 rounded-lg flex items-center hover:bg-slate-700 transition-colors duration-200 text-sm sm:text-base"
                    >
                        <PlusIcon className="w-4 h-4 mr-2" />
                        <span className="hidden sm:inline">Add Project</span>
                        <span className="sm:hidden">Add</span>
                    </button>
                </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">Project List</h3>

            {/* Responsive grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {projects.length === 0 ? (
                    <div className="col-span-full">
                        <p className="text-gray-500 text-center py-8">No projects found. Click "Add Project" to create one.</p>
                    </div>
                ) : (
                    projects.map((project) => {
                        // Get the first assigned admin (if any)
                        const admin = admins.find(a => project.adminIds?.includes(a.id));
                        // Status can be improved to reflect your logic
                        const status = project.status || 'Development';
                        return (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                admin={admin}
                                status={status}
                                onClick={() => handleProjectClick(project)}
                            />
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default Dashboard;
