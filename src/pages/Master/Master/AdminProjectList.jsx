import React, { useState, useEffect } from 'react';
import { db } from '../../../firebase';
import { collection, onSnapshot } from 'firebase/firestore';

const AdminProjectList = ({ onManageAdmins }) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsub = onSnapshot(collection(db, 'projects'), (snapshot) => {
            setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoading(false);
        });
        return () => unsub();
    }, []);

    return (
        <div>
            <h2 className="text-3xl font-bold text-primary">Assign admins</h2>
            <p className="text-secondary mt-1 mb-6">List of projects</p>
            {loading ? (
                <div className="text-gray-400 text-center py-12">Loading projects...</div>
            ) : (
                <div className="space-y-4">
                    {projects.length === 0 ? (
                        <div className="text-gray-400 text-center py-12">No projects found.</div>
                    ) : (
                        projects.map(project => (
                            <div key={project.id} className="bg-form border border-secondary p-4 rounded-xl flex justify-between items-center">
                                <span className="font-semibold text-primary">{project.name}</span>
                                <button
                                    onClick={() => onManageAdmins(project)}
                                    className="bg-button text-white font-semibold py-2 px-4 rounded-lg hover:bg-primary hover:text-secondary transition-colors duration-200 text-sm"
                                >
                                    Manage admins
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminProjectList;
