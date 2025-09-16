import React, { useState, useEffect } from 'react';
import { db } from '../../../firebase';
import { collection, addDoc, getDocs, doc, updateDoc, arrayUnion } from 'firebase/firestore';

const AddAdmin = ({ setActiveLink }) => {
    const [adminName, setAdminName] = useState('');
    const [adminEmail, setAdminEmail] = useState('');
    const [adminPhone, setAdminPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState('');
    const [showProjectDropdown, setShowProjectDropdown] = useState(false);
    const [projectAdmins, setProjectAdmins] = useState({});

    useEffect(() => {
        fetchAdmins();
        fetchProjects();
    }, []);

    useEffect(() => {
        if (selectedProject) {
            loadProjectAdmins(selectedProject);
        }
    }, [selectedProject, admins]);

    const fetchAdmins = async () => {
        try {
            const snapshot = await getDocs(collection(db, 'admins'));
            setAdmins(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } catch (error) {
            console.error("Error fetching admins:", error);
        }
    };

    const fetchProjects = async () => {
        try {
            const snapshot = await getDocs(collection(db, 'projects'));
            const projectList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setProjects(projectList);
            if (projectList.length > 0) {
                setSelectedProject(projectList[0].id);
            }
        } catch (error) {
            console.error("Error fetching projects:", error);
        }
    };

    const loadProjectAdmins = (projectId) => {
        const project = projects.find(p => p.id === projectId);
        if (project) {
            const adminList = (project.adminIds || [])
                .map(id => admins.find(admin => admin.id === id))
                .filter(Boolean);
            setProjectAdmins(prev => ({ ...prev, [projectId]: adminList }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!adminName.trim()) {
            alert("Admin name is required");
            return;
        }

        if (!selectedProject) {
            alert("Please select a project to assign this admin");
            return;
        }

        setLoading(true);

        try {
            // Add the admin to the admin collection
            const adminDocRef = await addDoc(collection(db, 'admins'), {
                name: adminName,
                email: adminEmail,
                phone: adminPhone,
                createdAt: new Date()
            });

            // Link the admin directly to the selected project
            await updateDoc(doc(db, 'projects', selectedProject), {
                adminIds: arrayUnion(adminDocRef.id)
            });

            setAdminName('');
            setAdminEmail('');
            setAdminPhone('');
            alert("Admin added and assigned to project successfully!");

            // Refresh data
            fetchAdmins();
            fetchProjects();

        } catch (error) {
            console.error("Error adding admin:", error);
            alert("Failed to add admin. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        setActiveLink('dashboard');
    };

    const handleAssignAdminToProject = async (adminId) => {
        if (!selectedProject) {
            alert("Please select a project first");
            return;
        }

        try {
            await updateDoc(doc(db, 'projects', selectedProject), {
                adminIds: arrayUnion(adminId)
            });
            alert("Admin assigned to project successfully!");

            // Refresh the project data to show updated admins
            fetchProjects();
            loadProjectAdmins(selectedProject);
        } catch (error) {
            console.error("Error assigning admin to project:", error);
            alert("Failed to assign admin to project. Please try again.");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Add Admin</h2>
                    <p className="text-gray-500 mt-1">Create a new admin account</p>
                </div>
                <div className="flex space-x-4">
                    <div className="relative">
                        <button
                            onClick={() => setShowProjectDropdown(!showProjectDropdown)}
                            className="bg-sky-100 text-sky-800 font-semibold py-2 px-4 rounded-lg hover:bg-sky-200 transition-colors duration-200 flex items-center"
                        >
                            {selectedProject ? projects.find(p => p.id === selectedProject)?.name || "Select Project" : "Select Project"}
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        {showProjectDropdown && (
                            <>
                                <div className="fixed inset-0 z-0" onClick={() => setShowProjectDropdown(false)}></div>
                                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                                    {projects.length === 0 ? (
                                        <div className="p-4 text-gray-500">No projects available</div>
                                    ) : (
                                        projects.map(project => (
                                            <div
                                                key={project.id}
                                                className="p-3 hover:bg-sky-50 cursor-pointer"
                                                onClick={() => {
                                                    setSelectedProject(project.id);
                                                    setShowProjectDropdown(false);
                                                }}
                                            >
                                                {project.name}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                    <button
                        onClick={handleBack}
                        className="bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>

            {selectedProject && (
                <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Selected Project: {projects.find(p => p.id === selectedProject)?.name}</h3>
                    <div className="mb-4">
                        <h4 className="font-semibold text-gray-700 mb-2">Current Assigned Admins:</h4>
                        {projectAdmins[selectedProject]?.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {projectAdmins[selectedProject].map(admin => (
                                    <div key={admin.id} className="flex items-center bg-sky-50 px-3 py-1 rounded-full">
                                        <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-800 font-bold mr-2">
                                            {admin.name.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="text-gray-800">{admin.name}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">No admins assigned to this project yet.</p>
                        )}
                    </div>
                </div>
            )}

            <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Add New Admin</h3>
                <p className="text-gray-500 mb-4">The admin will automatically be assigned to the selected project above</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Admin Name*</label>
                        <input
                            type="text"
                            value={adminName}
                            onChange={(e) => setAdminName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                            placeholder="Enter admin name"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Email (Optional)</label>
                        <input
                            type="email"
                            value={adminEmail}
                            onChange={(e) => setAdminEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                            placeholder="Enter admin email"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-2">Phone (Optional)</label>
                        <input
                            type="tel"
                            value={adminPhone}
                            onChange={(e) => setAdminPhone(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                            placeholder="Enter admin phone number"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-slate-800 text-white font-semibold py-2 px-4 rounded-lg hover:bg-slate-700 transition-colors duration-200"
                        disabled={loading || !selectedProject}
                    >
                        {loading ? 'Adding...' : 'Add & Assign Admin'}
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-4">All Admins</h3>
                <p className="text-gray-500 mb-4">Click on an admin to assign them to the selected project</p>
                {admins.length === 0 ? (
                    <p className="text-gray-500">No admins found.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {admins.map(admin => (
                            <div
                                key={admin.id}
                                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
                                onClick={() => handleAssignAdminToProject(admin.id)}
                            >
                                <div className="font-semibold text-gray-800 text-lg">{admin.name}</div>
                                {admin.email && <div className="text-gray-600 text-sm">{admin.email}</div>}
                                {admin.phone && <div className="text-gray-600 text-sm">{admin.phone}</div>}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AddAdmin;
