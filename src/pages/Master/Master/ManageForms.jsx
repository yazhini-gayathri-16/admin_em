import React, { useState } from 'react';

import FormProjectList from './FormProjectList';
import FormEditor from './FormEditor';
import FormList from './FormList';



const ManageForms = () => {
    const [view, setView] = useState('projects'); // 'projects', 'forms', 'editor'
    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedForm, setSelectedForm] = useState(null);

    // Project selection
    const handleEditForms = (project) => {
        setSelectedProject(project);
        setView('forms');
    };

    // Form selection
    const handleEditForm = (form, updateCallback = null) => {
        setSelectedForm({ form, updateCallback });
        setView('editor');
    };

    // Back navigation
    const handleBackToProjects = () => {
        setView('projects');
        setSelectedProject(null);
    };

    const handleBackToForms = () => {
        setView('forms');
        setSelectedForm(null);
    };

    const handleSaveFormFromEditor = (formName, questions) => {
        if (selectedForm && selectedForm.updateCallback) {
            const updatedForm = {
                ...selectedForm.form,
                name: formName,
                questions: questions,
                updatedAt: new Date()
            };
            selectedForm.updateCallback(selectedForm.form.id, updatedForm);
        }
        handleBackToForms();
    };

    if (view === 'editor') {
        return (
            <FormEditor
                title="Manage Participation forms"
                selectedProject={selectedProject}
                onBack={handleBackToForms}
                formData={selectedForm?.form}
                onSave={handleSaveFormFromEditor}
            />
        );
    }


    if (view === 'forms') {
        return <FormList selectedProject={selectedProject} onBack={handleBackToProjects} onEditForm={handleEditForm} />;
    }

    return <FormProjectList onEditForm={handleEditForms} />;
};

export default ManageForms;

