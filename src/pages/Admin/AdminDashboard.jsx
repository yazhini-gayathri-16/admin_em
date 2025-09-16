import { useState, useEffect } from "react";
import ProjectDetail from "../../components/ProjectDetail";
import { projectService } from "../../services/projectService";
import { adminService } from "../../services/adminService";
import Header from "../../components/Header";
import SideBar from "../../components/SideBar";

export default function AdminDashboard() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [projects, setProjects] = useState([]);
    const [assignedProjects, setAssignedProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // For demo purposes, assuming current admin ID is 'admin1'
    // In a real app, this would come from authentication context
    const currentAdminId = 'demo-admin-1';

    // Fetch projects data from Firebase
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const allProjects = await projectService.getAllProjects();
                setProjects(allProjects);

                // Filter projects assigned to current admin
                const myProjects = allProjects.filter(project =>
                    project.adminIds && project.adminIds.includes(currentAdminId)
                );
                setAssignedProjects(myProjects);
            } catch (err) {
                console.error('Error fetching projects:', err);
                setError('Failed to load projects');
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [currentAdminId]);

    const handleProjectClick = (project) => {
        setSelectedProject(project);
    };

    const handleBackToProjects = () => {
        setSelectedProject(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="flex">
                    <SideBar />
                    <main className="flex-1 p-6">
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                            <p className="ml-4 text-gray-600">Loading projects...</p>
                        </div>
                    </main>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="flex">
                    <SideBar />
                    <main className="flex-1 p-6">
                        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                            <h3 className="font-bold text-red-700">Error Loading Projects</h3>
                            <p className="text-red-600">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                            >
                                Retry
                            </button>
                        </div>
                    </main>
                </div>
            </div>
        );
    }

    if (selectedProject) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="flex">
                    <SideBar />
                    <main className="flex-1">
                        <ProjectDetail project={selectedProject} onBack={handleBackToProjects} />
                    </main>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <div className="flex">
                <SideBar />
                <main className="flex-1 p-6">
                    <h1 className="text-2xl font-semibold text-gray-800 mb-6">Home</h1>

                    {/* Projects assigned section */}
                    <div className="mb-8">
                        <h2 className="text-lg font-medium text-slate-700 mb-4">Projects assigned to you</h2>
                        <div className="space-y-3">
                            {assignedProjects.length === 0 ? (
                                <div className="bg-gray-50 p-4 rounded-lg text-center">
                                    <p className="text-gray-500">No projects assigned to you yet.</p>
                                </div>
                            ) : (
                                assignedProjects.map((project) => (
                                    <div
                                        key={project.id}
                                        className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 cursor-pointer hover:bg-blue-100 transition-colors"
                                        onClick={() => handleProjectClick(project)}
                                    >
                                        <p className="text-slate-700 font-semibold">
                                            You are assigned as admin to <span className="text-blue-600">{project.title || project.name}</span>
                                        </p>
                                        <div className="flex items-center mt-2 text-sm text-gray-600">
                                            {project.startDate && (
                                                <span>Start: {new Date(project.startDate).toLocaleDateString()}</span>
                                            )}
                                            {project.endDate && (
                                                <span className="ml-4">End: {new Date(project.endDate).toLocaleDateString()}</span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* List of all projects section */}
                    <div>
                        <h2 className="text-lg font-medium text-slate-700 mb-4">All projects</h2>
                        <div className="space-y-3">
                            {projects.length === 0 ? (
                                <div className="bg-gray-50 p-4 rounded-lg text-center">
                                    <p className="text-gray-500">No projects found.</p>
                                </div>
                            ) : (
                                projects.map((project) => (
                                    <div
                                        key={project.id}
                                        onClick={() => handleProjectClick(project)}
                                        className="bg-[var(--color-secondary)] p-4 rounded-lg hover:bg-[var(--color-accent)] transition-colors cursor-pointer"
                                    >
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <p className="text-slate-700 font-medium text-lg">{project.title || project.name}</p>
                                                {project.description && (
                                                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">{project.description}</p>
                                                )}
                                                <div className="flex items-center mt-2 text-xs text-gray-500">
                                                    {project.keywords && project.keywords.length > 0 && (
                                                        <div className="flex flex-wrap gap-1">
                                                            {project.keywords.slice(0, 3).map((keyword, index) => (
                                                                <span key={index} className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                                                                    {keyword}
                                                                </span>
                                                            ))}
                                                            {project.keywords.length > 3 && (
                                                                <span className="text-gray-400">+{project.keywords.length - 3} more</span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            {project.adminIds?.includes(currentAdminId) && (
                                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                                    Assigned
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}