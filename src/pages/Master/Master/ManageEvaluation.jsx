import React, { useState } from 'react';
import EvaluationProjectList from './EvaluationProjectList';
import EvaluationFormList from './EvaluationFormList';
import EvaluationFormEditor from './EvaluationFormEditor';

const ManageEvaluation = () => {
    const [view, setView] = useState('projects'); // 'projects', 'forms', 'editor'
    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedForm, setSelectedForm] = useState(null);

    const handleEditForms = (project) => {
        setSelectedProject(project);
        setView('forms');
    };

    const handleEditForm = (form, updateCallback = null) => {
        setSelectedForm({ form, updateCallback });
        setView('editor');
    };

    const handleBackToProjects = () => {
        setView('projects');
        setSelectedProject(null);
    };

    const handleBackToForms = () => {
        setView('forms');
        setSelectedForm(null);
    };

    const handleSaveFormFromEditor = (formName, totalWeightage, parameters) => {
        if (selectedForm && selectedForm.updateCallback) {
            const updatedForm = {
                ...selectedForm.form,
                name: formName,
                totalWeightage: totalWeightage,
                parameters: parameters,
                updatedAt: new Date()
            };
            selectedForm.updateCallback(selectedForm.form.id, updatedForm);
        }
        handleBackToForms();
    };

    if (view === 'editor') {
        return (
            <EvaluationFormEditor
                title="Manage Evaluation forms"
                selectedProject={selectedProject}
                onBack={handleBackToForms}
                formData={selectedForm?.form}
                onSave={handleSaveFormFromEditor}
            />
        );
    }

    if (view === 'forms') {
        return <EvaluationFormList selectedProject={selectedProject} onBack={handleBackToProjects} onEditForm={handleEditForm} />;
    }

    return <EvaluationProjectList onEditForms={handleEditForms} />;
};

export default ManageEvaluation;

