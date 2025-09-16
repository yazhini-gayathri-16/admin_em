import React, { useState, useEffect } from 'react';
import { EditIcon } from './Icons';
import { db } from '../../../firebase';
import { collection, getDocs } from 'firebase/firestore';

const EvaluationProjectList = ({ onEditForms }) => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
            const snapshot = await getDocs(collection(db, 'projects'));
            setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        };
        fetchProjects();
    }, []);

    return (
        <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Manage evaluation forms</h2>
            <p className="text-secondary mb-6">List of projects</p>
            {projects.length === 0 ? (
                <div className="text-gray-400 text-center py-12">No projects are created yet.</div>
            ) : (
                <div className="space-y-4">
                    {projects.map(project => (
                        <div key={project.id} className="bg-form border border-secondary p-4 rounded-xl flex justify-between items-center">
                            <span className="font-semibold text-primary">{project.name}</span>
                            <button onClick={() => onEditForms(project)} className="text-secondary hover:text-primary"><EditIcon /></button>
                        </div>
                    ))}
                </div>
            )}
            <div className="flex justify-end space-x-4 mt-8">
                <button className="bg-button text-white font-semibold py-2 px-6 rounded-lg hover:bg-primary hover:text-secondary">Save</button>
            </div>
        </div>
    );
};

export default EvaluationProjectList;
