import React, { useState, useEffect } from 'react';
import { db } from '../../../firebase';
import { collection, addDoc } from 'firebase/firestore';
import {
    getParticipationForms,
    saveParticipationForms,
    getEvaluationForms,
    saveEvaluationForms
} from '../../../utils/formStorage';
import ManageAdminList from './ManageAdminList';
import FormList from './FormList';
import FormEditor from './FormEditor';
import EvaluationFormList from './EvaluationFormList';
import EvaluationFormEditor from './EvaluationFormEditor';

const NewProject = ({ setActiveLink }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startDate: '',
        endDate: '',
        keywords: ['Hackathon']
    });
    const [showAdminList, setShowAdminList] = useState(false);
    const [formErrors, setFormErrors] = useState({});
    const [projectId, setProjectId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showFormEditor, setShowFormEditor] = useState(false);
    const [selectedForm, setSelectedForm] = useState(null);
    const [forms, setForms] = useState([]);
    const [showEvaluationFormEditor, setShowEvaluationFormEditor] = useState(false);
    const [selectedEvaluationForm, setSelectedEvaluationForm] = useState(null);
    const [evaluationForms, setEvaluationForms] = useState([]);

    // Load forms from localStorage when projectId is available
    useEffect(() => {
        if (projectId) {
            const participationFormsFromStorage = getParticipationForms(projectId);
            const evaluationFormsFromStorage = getEvaluationForms(projectId);

            setForms(participationFormsFromStorage);
            setEvaluationForms(evaluationFormsFromStorage);
        }
    }, [projectId]);

    // Save forms to localStorage whenever they change
    useEffect(() => {
        if (projectId && forms.length >= 0) {
            saveParticipationForms(projectId, forms);
        }
    }, [projectId, forms]);

    useEffect(() => {
        if (projectId && evaluationForms.length >= 0) {
            saveEvaluationForms(projectId, evaluationForms);
        }
    }, [projectId, evaluationForms]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleKeywordDelete = (keywordToDelete) => {
        setFormData(prev => ({
            ...prev,
            keywords: prev.keywords.filter(k => k !== keywordToDelete)
        }));
    };

    const handleKeywordAdd = (e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            e.preventDefault();
            const newKeyword = e.target.value.trim();
            if (!formData.keywords.includes(newKeyword)) {
                setFormData(prev => ({
                    ...prev,
                    keywords: [...prev.keywords, newKeyword]
                }));
                e.target.value = '';
            }
        }
    };

    const validateBasicInfo = () => {
        const errors = {};
        if (!formData.title.trim()) errors.title = 'Title is required';
        if (!formData.description.trim()) errors.description = 'Description is required';
        if (!formData.startDate) errors.startDate = 'Start date is required';
        if (!formData.endDate) errors.endDate = 'End date is required';
        if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
            errors.endDate = 'End date must be after start date';
        }
        return errors;
    };

    const handleCreateProject = async () => {
        setLoading(true);
        try {
            const projectData = {
                name: formData.title,
                description: formData.description,
                startDate: formData.startDate,
                endDate: formData.endDate,
                keywords: formData.keywords,
                adminIds: [],
                events: [],
                forms: [],
                createdAt: new Date()
            };

            const docRef = await addDoc(collection(db, 'projects'), projectData);
            setProjectId(docRef.id);
            return docRef.id;
        } catch (error) {
            console.error("Error creating project:", error);
            alert("Failed to create project. Please try again.");
            return null;
        } finally {
            setLoading(false);
        }
    };

    const handleNextStep = async () => {
        if (currentStep === 1) {
            const errors = validateBasicInfo();
            if (Object.keys(errors).length === 0) {
                // Create the project in Firebase first
                const id = await handleCreateProject();
                if (id) {
                    setCurrentStep(2);
                }
            } else {
                setFormErrors(errors);
            }
        } else if (currentStep === 2) {
            setCurrentStep(3);
        } else if (currentStep === 3) {
            setCurrentStep(4);
        } else if (currentStep === 4) {
            setCurrentStep(5);
        }
    };

    const handleSkip = () => {
        if (currentStep < 5) {
            setCurrentStep(currentStep + 1);
        } else {
            // Complete project creation and redirect to dashboard
            setActiveLink('dashboard');
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleFinish = () => {
        // Complete project creation and redirect to dashboard
        setActiveLink('dashboard');
    };

    const addForm = () => {
        const newForm = {
            id: Date.now(),
            name: `New Participation Form ${forms.length + 1}`,
            questions: [
                { id: 1, text: 'Type question', type: 'short-answer', required: true, options: [] },
                { id: 2, text: 'Type question', type: 'multiple-choice', required: false, options: ['Option 1'] },
            ],
            createdAt: new Date()
        };
        setForms([...forms, newForm]);
    };

    const updateForm = (formId, updatedForm) => {
        setForms(forms.map(form => form.id === formId ? updatedForm : form));
    };

    const deleteForm = (formId) => {
        setForms(forms.filter(form => form.id !== formId));
    };

    const handleEditForm = (form) => {
        setSelectedForm(form);
        setShowFormEditor(true);
    };

    const handleBackFromFormEditor = () => {
        setShowFormEditor(false);
        setSelectedForm(null);
    };

    const handleSaveForm = (formName, questions) => {
        if (selectedForm) {
            const updatedForm = {
                ...selectedForm,
                name: formName,
                questions: questions,
                updatedAt: new Date()
            };
            updateForm(selectedForm.id, updatedForm);
        }
        handleBackFromFormEditor();
    };

    // Evaluation Forms Management
    const addEvaluationForm = () => {
        const newForm = {
            id: Date.now(),
            name: `New Evaluation Form ${evaluationForms.length + 1}`,
            totalWeightage: 100,
            parameters: [
                { id: 1, name: 'Parameter 1', description: '', weightage: 50 },
                { id: 2, name: 'Parameter 2', description: '', weightage: 50 },
            ],
            createdAt: new Date()
        };
        setEvaluationForms([...evaluationForms, newForm]);
    };

    const updateEvaluationForm = (formId, updatedForm) => {
        setEvaluationForms(evaluationForms.map(form => form.id === formId ? updatedForm : form));
    };

    const deleteEvaluationForm = (formId) => {
        setEvaluationForms(evaluationForms.filter(form => form.id !== formId));
    };

    const handleEditEvaluationForm = (form) => {
        setSelectedEvaluationForm(form);
        setShowEvaluationFormEditor(true);
    };

    const handleBackFromEvaluationFormEditor = () => {
        setShowEvaluationFormEditor(false);
        setSelectedEvaluationForm(null);
    };

    const handleSaveEvaluationForm = (formName, totalWeightage, parameters) => {
        if (selectedEvaluationForm) {
            const updatedForm = {
                ...selectedEvaluationForm,
                name: formName,
                totalWeightage: totalWeightage,
                parameters: parameters,
                updatedAt: new Date()
            };
            updateEvaluationForm(selectedEvaluationForm.id, updatedForm);
        }
        handleBackFromEvaluationFormEditor();
    };


    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-4xl">
                        <h3 className="text-xl font-semibold mb-4">Step 1: Basic Information</h3>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2" htmlFor="title">
                                    Project title: <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Ex: IEEE, Annual Sports meet"
                                    className="w-full px-4 py-2 border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                                />
                                {formErrors.title && <p className="mt-1 text-sm text-red-500">{formErrors.title}</p>}
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2" htmlFor="description">
                                    Project description: <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="6"
                                    placeholder="Write project description within 300 words."
                                    className="w-full px-4 py-2 border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                                />
                                {formErrors.description && <p className="mt-1 text-sm text-red-500">{formErrors.description}</p>}
                            </div>

                            <div className="flex space-x-6">
                                <div className="flex-1">
                                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="startDate">
                                        Start date: <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        id="startDate"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                                    />
                                    {formErrors.startDate && <p className="mt-1 text-sm text-red-500">{formErrors.startDate}</p>}
                                </div>
                                <div className="flex-1">
                                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="endDate">
                                        End date: <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        id="endDate"
                                        name="endDate"
                                        value={formData.endDate}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                                    />
                                    {formErrors.endDate && <p className="mt-1 text-sm text-red-500">{formErrors.endDate}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-semibold mb-2" htmlFor="keywords">
                                    Project keywords
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        onKeyPress={handleKeywordAdd}
                                        placeholder="Press Enter to add keywords"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                                    />
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {formData.keywords.map(keyword => (
                                            <span
                                                key={keyword}
                                                className="inline-flex items-center bg-secondary/10 text-secondary text-sm font-medium px-2.5 py-0.5 rounded-full"
                                            >
                                                {keyword}
                                                <button
                                                    type="button"
                                                    onClick={() => handleKeywordDelete(keyword)}
                                                    className="ml-1 text-secondary hover:text-primary"
                                                >
                                                    ×
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                );
            case 2:
                return (
                    <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-full">
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">Step 2: Assign Admins</h3>
                            <p className="text-gray-600">Assign administrators to manage this project.</p>
                        </div>

                        <ManageAdminList
                            selectedProject={{ id: projectId, name: formData.title }}
                            onBack={() => {}} // Empty function since we handle navigation differently in wizard
                            isFromNewProject={true}
                        />
                    </div>
                );
            case 3:
                if (showFormEditor) {
                    return (
                        <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-full">
                            <FormEditor
                                title="Edit Form"
                                selectedProject={{ id: projectId, name: formData.title }}
                                onBack={handleBackFromFormEditor}
                                formData={selectedForm}
                                onSave={handleSaveForm}
                            />
                        </div>
                    );
                }
                return (
                    <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-full">
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">Step 3: Manage Forms</h3>
                            <p className="text-gray-600">Create and manage forms for this project.</p>
                        </div>

                        <FormList
                            selectedProject={{ id: projectId, name: formData.title }}
                            onBack={() => {}} // Empty function since we handle navigation differently in wizard
                            onEditForm={handleEditForm} // Now properly handles form editing
                            isFromNewProject={true}
                            forms={forms}
                            addForm={addForm}
                            deleteForm={deleteForm}
                        />
                    </div>
                );
            case 4:
                if (showEvaluationFormEditor) {
                    return (
                        <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-full">
                            <EvaluationFormEditor
                                title="Edit Evaluation Form"
                                selectedProject={{ id: projectId, name: formData.title }}
                                onBack={handleBackFromEvaluationFormEditor}
                                formData={selectedEvaluationForm}
                                onSave={handleSaveEvaluationForm}
                            />
                        </div>
                    );
                }
                return (
                    <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-full">
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold mb-2">Step 4: Manage Evaluation Forms</h3>
                            <p className="text-gray-600">Create and manage evaluation forms for this project.</p>
                        </div>

                        <EvaluationFormList
                            selectedProject={{ id: projectId, name: formData.title }}
                            onBack={() => {}} // Empty function since we handle navigation differently in wizard
                            onEditForm={handleEditEvaluationForm}
                            isFromNewProject={true}
                            evaluationForms={evaluationForms}
                            addEvaluationForm={addEvaluationForm}
                            deleteEvaluationForm={deleteEvaluationForm}
                        />
                    </div>
                );
            case 5:
                return (
                    <div className="bg-form border-2 border-secondary p-8 rounded-2xl max-w-4xl">
                        <h3 className="text-xl font-semibold mb-4">Step 5: Project Completion</h3>
                        <div className="flex items-center justify-center p-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h4 className="text-xl font-bold text-primary mb-2">Project Created Successfully!</h4>
                                <p className="text-secondary mb-6">
                                    You have successfully created "{formData.title}". You can now add events and forms for this project.
                                </p>
                                <button
                                    onClick={handleFinish}
                                    className="bg-button text-white font-semibold py-2 px-6 rounded-lg hover:bg-primary hover:text-secondary transition-colors duration-200"
                                >
                                    Go to Dashboard
                                </button>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-primary mb-6">New Project</h2>

            {/* Progress indicators */}
            <div className="flex items-center mb-6">
                {[1, 2, 3, 4, 5].map(step => (
                    <div key={step} className="flex items-center">
                        <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold 
                                ${currentStep === step ? 'bg-secondary text-white' : 
                                currentStep > step ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}
                        >
                            {currentStep > step ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            ) : step}
                        </div>
                        <div className={`text-sm ml-2 ${currentStep === step ? 'text-secondary font-medium' : 'text-gray-500'}`}>
                            {step === 1 ? 'Basic Info' : step === 2 ? 'Assign Admins' : step === 3 ? 'Manage Forms' : step === 4 ? 'Evaluation Forms' : 'Complete'}
                        </div>
                        {step < 5 && (
                            <div className={`w-12 h-1 mx-2 ${currentStep > step ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                        )}
                    </div>
                ))}
            </div>

            {renderStep()}

            {/* Hide navigation buttons when in form editors */}
            {!(currentStep === 3 && showFormEditor) && !(currentStep === 4 && showEvaluationFormEditor) && (
                <div className="flex justify-end mt-8 space-x-4">
                    {currentStep > 1 && (
                        <button
                            onClick={handleBack}
                            className="bg-form text-primary font-semibold py-2 px-6 rounded-lg hover:bg-secondary/10 transition-colors duration-200"
                            disabled={loading}
                        >
                            Back
                        </button>
                    )}

                    {currentStep < 5 && (
                        <button
                            onClick={handleSkip}
                            className="bg-form text-secondary font-semibold py-2 px-6 rounded-lg hover:bg-secondary/10 transition-colors duration-200"
                            disabled={loading || (currentStep === 1 && !projectId)}
                        >
                            Skip
                        </button>
                    )}

                    {currentStep < 5 && (
                        <button
                            onClick={handleNextStep}
                            className="bg-button text-white font-semibold py-2 px-6 rounded-lg hover:bg-primary hover:text-secondary transition-colors duration-200"
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : currentStep === 1 ? 'Create Project' : 'Next'}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default NewProject;
