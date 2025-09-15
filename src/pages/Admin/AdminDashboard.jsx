import { useState } from "react";
import ProjectDetail from "../../components/ProjectDetail";

export default function AdminDashboard() {
    const [selectedProject, setSelectedProject] = useState(null);

    const assignedProjects = [
        {
            id: 1,
            message: "Priyanka have assigned you as admin to IEEE Xtreme"
        }
    ];

    const projectsList = [
        { id: 1, name: "Techno symposium 2025" },
        { id: 2, name: "NCC students camp" },
        { id: 3, name: "IEEE 24 hrs hackathon" }
    ];

    const handleProjectClick = (project) => {
        setSelectedProject(project);
    };

    const handleBackToProjects = () => {
        setSelectedProject(null);
    };

    if (selectedProject) {
        return <ProjectDetail project={selectedProject} onBack={handleBackToProjects} />;
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Home</h1>

            {/* Projects assigned section */}
            <div className="mb-8">
                <h2 className="text-lg font-medium text-slate-700 mb-4">Projects assigned</h2>
                <div className="space-y-3">
                    {assignedProjects.map((project) => (
                        <div key={project.id} className="bg-[var(--color-secondary)] p-4 rounded-lg">
                            <p className="text-slate-700 font-semibold">{project.message}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* List of projects section */}
            <div>
                <h2 className="text-lg font-medium text-slate-700 mb-4">List of projects</h2>
                <div className="space-y-3">
                    {projectsList.map((project) => (
                        <div
                            key={project.id}
                            onClick={() => handleProjectClick(project)}
                            className="bg-[var(--color-secondary)] p-4 rounded-lg hover:bg-[var(--color-accent)] transition-colors cursor-pointer"
                        >
                            <p className="text-slate-700 font-medium">{project.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}