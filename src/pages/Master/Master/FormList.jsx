import React, { useState, useEffect } from 'react';
import { DocumentIcon, TrashIcon, PlusIcon } from './Icons';
import {
    getParticipationForms,
    addParticipationForm as addParticipationFormToStorage,
    updateParticipationForm as updateParticipationFormInStorage,
    deleteParticipationForm as deleteParticipationFormFromStorage
} from '../../../utils/formStorage';

// This is the participation forms list for ManageForms (not evaluation forms)
const FormList = ({
    selectedProject,
    onBack,
    onEditForm,
    isFromNewProject = false,
    forms = [],
    addForm = null,
    deleteForm = null
}) => {
    // If external props not provided, use local state (for standalone use)
    const [localForms, setLocalForms] = useState([]);
    const [deleteConfirm, setDeleteConfirm] = useState({ show: false, formId: null, formName: null });

    // Load forms from localStorage when selectedProject changes and no external forms provided
    useEffect(() => {
        if (selectedProject && !addForm) {
            const formsFromStorage = getParticipationForms(selectedProject.id);
            setLocalForms(formsFromStorage);
        }
    }, [selectedProject, addForm]);

    const activeForms = forms.length > 0 || addForm ? forms : localForms;

    const handleAddForm = () => {
        if (addForm) {
            addForm();
        } else if (selectedProject) {
            const newForm = {
                id: Date.now(),
                name: `New Participation Form ${localForms.length + 1}`,
                questions: [
                    { id: 1, text: 'Type question', type: 'short-answer', required: true, options: [] },
                    { id: 2, text: 'Type question', type: 'multiple-choice', required: false, options: ['Option 1'] },
                ],
                createdAt: new Date()
            };
            const updatedForms = addParticipationFormToStorage(selectedProject.id, newForm);
            setLocalForms(updatedForms);
        }
    };

    const handleDeleteClick = (form) => {
        setDeleteConfirm({ show: true, formId: form.id, formName: form.name });
    };

    const confirmDelete = () => {
        if (deleteConfirm.formId) {
            if (deleteForm) {
                deleteForm(deleteConfirm.formId);
            } else if (selectedProject) {
                const updatedForms = deleteParticipationFormFromStorage(selectedProject.id, deleteConfirm.formId);
                setLocalForms(updatedForms);
            }
        }
        setDeleteConfirm({ show: false, formId: null, formName: null });
    };

    const cancelDelete = () => {
        setDeleteConfirm({ show: false, formId: null, formName: null });
    };

    const handleUpdateForm = (formId, updatedForm) => {
        if (selectedProject && !addForm) {
            const updatedForms = updateParticipationFormInStorage(selectedProject.id, formId, updatedForm);
            setLocalForms(updatedForms);
        }
    };
    return (
        <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Manage participation forms</h2>
            <p className="text-secondary mb-6">List of forms for: <span className="font-semibold text-primary">{selectedProject?.name || 'Unknown Project'}</span></p>
            <button onClick={handleAddForm} className="bg-button text-white font-semibold py-2 px-4 rounded-lg flex items-center hover:bg-primary hover:text-secondary transition-colors duration-200 mb-6"><PlusIcon className="w-4 h-4 mr-2" />Add new form</button>
            <div className="bg-form border-2 border-secondary p-6 rounded-2xl">
                <div className="space-y-3">
                    {activeForms.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-500">No forms created yet. Click "Add new form" to create your first form.</p>
                        </div>
                    ) : (
                        activeForms.map(form => (
                            <div key={form.id} className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-between border border-secondary">
                                <div className="flex items-center space-x-4">
                                    <DocumentIcon />
                                    <span className="font-medium text-primary">{form.name}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => onEditForm(form, handleUpdateForm)} className="text-blue-500 hover:text-blue-700">Edit</button>
                                    <button onClick={() => handleDeleteClick(form)} className="text-red-500 hover:text-red-700"><TrashIcon /></button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            {/* Bottom buttons - only show when not in NewProject wizard */}
            {!isFromNewProject && (
                <div className="flex justify-end space-x-4 mt-8">
                    <button onClick={onBack} className="bg-form text-primary font-semibold py-2 px-6 rounded-lg hover:bg-secondary/10 transition-colors duration-200">Back</button>
                    <button className="bg-form text-secondary font-semibold py-2 px-6 rounded-lg hover:bg-secondary/10 transition-colors duration-200">Skip</button>
                    <button className="bg-button text-white font-semibold py-2 px-6 rounded-lg hover:bg-primary hover:text-secondary transition-colors duration-200">Save</button>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm.show && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Delete Form</h3>
                        <p className="text-gray-600 mb-6">Are you sure you want to delete "{deleteConfirm.formName}"? This action cannot be undone.</p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={cancelDelete}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                                No
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Yes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FormList;
