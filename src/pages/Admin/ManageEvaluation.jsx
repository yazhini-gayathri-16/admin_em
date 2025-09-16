import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, FileText } from 'lucide-react';
import { projectService } from '../../services/projectService';
import { getEvaluationForms } from '../../utils/formStorage';

function RatingScale({ value, onChange }) {
    // Scale marks 0,10,20,30,40,50
    const marks = [0, 10, 20, 30, 40, 50];
    return (
        <div className="py-2">
            <div className="flex items-center justify-between">
                {marks.map((m) => (
                    <div key={m} className="flex flex-col items-center w-1/6">
                        <div
                            onClick={() => onChange(m)}
                            className={`w-4 h-4 rounded-full border ${value === m ? 'bg-[var(--color-button-primary)]' : 'bg-white'} cursor-pointer`}
                        />
                        <div className="text-xs text-[var(--color-text-secondary)] mt-2">{m}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function ManageEvaluation() {
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);
    const [forms, setForms] = useState([]);
    const [selectedForm, setSelectedForm] = useState(null);
    const [ratings, setRatings] = useState({});
    const [comments, setComments] = useState({});
    const [loading, setLoading] = useState(true);
    const [isEditMode, setIsEditMode] = useState(false);

    // Fetch projects on component mount
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const allProjects = await projectService.getAllProjects();
                setProjects(allProjects);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    // When a project is selected, fetch its evaluation forms
    useEffect(() => {
        if (selectedProject) {
            const projectForms = getEvaluationForms(selectedProject.id);
            setForms(projectForms);
        }
    }, [selectedProject]);

    const handleProjectClick = (project) => {
        setSelectedProject(project);
        setSelectedForm(null);
    };

    const handleFormClick = (form) => {
        setSelectedForm(form);
    };

    const handleBackToProjects = () => {
        setSelectedProject(null);
        setSelectedForm(null);
        setForms([]);
    };

    const handleBackToForms = () => {
        setSelectedForm(null);
        setIsEditMode(false);
    };

    const handleRequestEditAccess = () => {
        setIsEditMode(true);
    };

    const handleRatingChange = (qid, val) => {
        setRatings((s) => ({ ...s, [qid]: val }));
    };

    const handleCommentChange = (qid, val) => {
        setComments((s) => ({ ...s, [qid]: val }));
    };

    if (loading) {
        return (
            <div className="p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    <p className="ml-4 text-gray-600">Loading projects...</p>
                </div>
            </div>
        );
    }

    // Show individual form details
    if (selectedForm) {
        return (
            <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={handleBackToForms}
                        className="w-9 h-9 rounded-full flex items-center justify-center bg-white/5 text-[var(--color-text-secondary)] hover:bg-white/10"
                    >
                        <ArrowLeft />
                    </button>
                    <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)]">Manage evaluation forms</h1>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <h2 className="text-xl font-semibold text-blue-800 mb-2">{selectedForm.name}</h2>
                    <p className="text-blue-600 mb-4">Evaluation form for {selectedProject.title || selectedProject.name}</p>
                </div>

                <p className="text-[var(--color-text-secondary)] mb-4">View evaluation forms</p>

                <div className="space-y-4">
                    {selectedForm.questions && selectedForm.questions.map((question, index) => (
                        <div key={index} className="bg-[var(--color-secondary)] rounded p-4 shadow">
                            <div className="text-[var(--color-text-secondary)] font-medium mb-3">
                                {index + 1}. {question.text || question.question} {question.required && <span className="text-red-500">*</span>}
                            </div>

                            {/* Rating Scale */}
                            {question.type === 'rating' && (
                                <div className="mt-2">
                                    {isEditMode ? (
                                        <RatingScale
                                            value={ratings[`q${index + 1}`] || 0}
                                            onChange={(v) => handleRatingChange(`q${index + 1}`, v)}
                                        />
                                    ) : (
                                        <div className="py-2">
                                            <div className="flex items-center justify-between">
                                                {[0, 10, 20, 30, 40, 50].map((mark) => (
                                                    <div key={mark} className="flex flex-col items-center w-1/6">
                                                        <div className="w-4 h-4 rounded-full border bg-white cursor-default opacity-60" />
                                                        <div className="text-xs text-[var(--color-text-secondary)] mt-2 opacity-60">{mark}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Short Answer Text */}
                            {(question.type === 'short-answer' || question.type === 'text') && (
                                <div className="mt-2">
                                    {isEditMode ? (
                                        <input
                                            type="text"
                                            placeholder={question.placeholder || "Enter your answer"}
                                            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    ) : (
                                        <div className="border-b-2 border-dashed border-gray-300 py-2 min-h-[32px]"></div>
                                    )}
                                </div>
                            )}

                            {/* Paragraph/Long Text */}
                            {(question.type === 'paragraph' || question.type === 'textarea') && (
                                <div className="mt-2">
                                    {isEditMode ? (
                                        <textarea
                                            value={comments[`q${index + 1}`] || ''}
                                            onChange={(e) => handleCommentChange(`q${index + 1}`, e.target.value)}
                                            className="w-full h-28 p-4 rounded border border-dashed border-[var(--color-accent)] bg-white/80"
                                            placeholder={question.placeholder || "Enter your answer"}
                                        />
                                    ) : (
                                        <div className="space-y-2">
                                            <div className="border-b-2 border-dashed border-gray-300 py-2 min-h-[32px]"></div>
                                            <div className="border-b-2 border-dashed border-gray-300 py-2 min-h-[32px]"></div>
                                            <div className="border-b-2 border-dashed border-gray-300 py-2 min-h-[32px]"></div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Multiple Choice Radio */}
                            {(question.type === 'multiple-choice' || question.type === 'radio') && (
                                <div className="space-y-2 mt-2">
                                    {question.options && question.options.map((option, optIndex) => (
                                        <label key={optIndex} className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name={`question-${index}`}
                                                disabled={!isEditMode}
                                                className={`${isEditMode ? 'cursor-pointer' : 'cursor-default'}`}
                                            />
                                            <span className={`${isEditMode ? 'text-gray-800' : 'text-gray-600'}`}>{option}</span>
                                        </label>
                                    ))}
                                </div>
                            )}

                            {/* Multiple Choice Checkbox */}
                            {(question.type === 'checkboxes' || question.type === 'checkbox') && (
                                <div className="space-y-2 mt-2">
                                    {question.options && question.options.map((option, optIndex) => (
                                        <label key={optIndex} className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                disabled={!isEditMode}
                                                className={`${isEditMode ? 'cursor-pointer' : 'cursor-default'}`}
                                            />
                                            <span className={`${isEditMode ? 'text-gray-800' : 'text-gray-600'}`}>{option}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                    {(!selectedForm.questions || selectedForm.questions.length === 0) && (
                        <div className="text-center py-8">
                            <p className="text-gray-500">No questions found in this evaluation form.</p>
                        </div>
                    )}
                </div>

                <div className="flex gap-4 justify-end mt-6">
                    <button
                        onClick={handleBackToForms}
                        className="px-4 py-2 rounded bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90"
                    >
                        Back
                    </button>
                    {!isEditMode ? (
                        <button
                            onClick={handleRequestEditAccess}
                            className="px-4 py-2 rounded bg-[var(--color-button-primary)] text-white hover:bg-[var(--color-button-primary)]/90"
                        >
                            Request edit access
                        </button>
                    ) : (
                        <button className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">
                            Save
                        </button>
                    )}
                </div>
            </div>
        );
    }

    // Show forms list for selected project
    if (selectedProject) {
        return (
            <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={handleBackToProjects}
                        className="w-9 h-9 rounded-full flex items-center justify-center bg-white/5 text-[var(--color-text-secondary)] hover:bg-white/10"
                    >
                        <ArrowLeft />
                    </button>
                    <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)]">Manage evaluation forms</h1>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <h2 className="text-xl font-semibold text-blue-800">{selectedProject.title || selectedProject.name}</h2>
                    <p className="text-blue-600">Evaluation form for {selectedProject.title || selectedProject.name} event</p>
                </div>

                {forms.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No evaluation forms found for this project.</p>
                        <p className="text-gray-400 text-sm mt-2">Forms created by the master will appear here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {forms.map((form) => (
                            <div
                                key={form.id}
                                className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                                onClick={() => handleFormClick(form)}
                            >
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center shadow-sm">
                                            <FileText size={18} className="text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-800">{form.name}</h3>
                                            <p className="text-gray-600 text-sm mt-1">
                                                {form.questions ? `${form.questions.length} questions` : 'No questions'}
                                            </p>
                                            {form.createdAt && (
                                                <p className="text-gray-400 text-xs mt-1">
                                                    Created: {new Date(form.createdAt).toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <Edit className="w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // Show projects list
    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-6">Manage evaluation forms</h1>
            <p className="text-[var(--color-text-secondary)] mb-6">List of projects</p>

            {projects.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">No projects found.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-white p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleProjectClick(project)}
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-semibold text-gray-800">{project.title || project.name}</h3>
                                </div>
                                <Edit className="w-5 h-5 text-gray-400" />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
