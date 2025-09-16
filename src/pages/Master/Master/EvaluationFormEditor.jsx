import React, { useState, useEffect } from 'react';
import { PlusIcon, TrashIcon, CopyIcon, DragHandleIcon } from './Icons';

const EvaluationParameter = ({ parameter, updateParameter, deleteParameter, duplicateParameter, totalWeightage }) => {
    const [nameError, setNameError] = useState('');
    const [weightageError, setWeightageError] = useState('');

    const handleNameChange = (e) => {
        const value = e.target.value;
        setNameError('');
        updateParameter(parameter.id, { ...parameter, name: value });
    };

    const handleDescriptionChange = (e) => {
        updateParameter(parameter.id, { ...parameter, description: e.target.value });
    };

    const handleWeightageChange = (e) => {
        const value = parseInt(e.target.value) || 0;
        setWeightageError('');

        if (value > totalWeightage) {
            setWeightageError(`Weightage cannot exceed total weightage (${totalWeightage})`);
            return;
        }

        updateParameter(parameter.id, { ...parameter, weightage: value });
    };

    return (
        <div className="bg-form border-2 border-secondary p-6 rounded-2xl relative mb-6">
            <div className="absolute top-1/2 -translate-y-1/2 -left-10">
                <DragHandleIcon />
            </div>

            <div className="flex items-center space-x-4 mb-4">
                <input
                    type="text"
                    value={parameter.name}
                    onChange={handleNameChange}
                    className={`flex-1 px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary ${
                        nameError ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Parameter name (e.g., Parameter 1)"
                />
                <div className="flex items-center space-x-2">
                    <label className="text-gray-700 font-medium">Weightage:</label>
                    <input
                        type="number"
                        value={parameter.weightage}
                        onChange={handleWeightageChange}
                        min="0"
                        max={totalWeightage}
                        className={`w-20 px-3 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary ${
                            weightageError ? 'border-red-500' : 'border-gray-300'
                        }`}
                    />
                    <span className="text-gray-500">/ {totalWeightage}</span>
                </div>
            </div>

            {nameError && <p className="text-red-500 text-sm mb-2">{nameError}</p>}
            {weightageError && <p className="text-red-500 text-sm mb-2">{weightageError}</p>}

            <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Parameter Description:</label>
                <textarea
                    value={parameter.description}
                    onChange={handleDescriptionChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                    placeholder="Describe what this parameter evaluates..."
                />
            </div>

            <div className="border-t border-gray-300 pt-4 flex items-center justify-end space-x-4">
                <button
                    onClick={() => duplicateParameter(parameter.id)}
                    className="p-2 hover:bg-gray-100 rounded-full"
                    title="Duplicate parameter"
                >
                    <CopyIcon />
                </button>
                <button
                    onClick={() => deleteParameter(parameter.id)}
                    className="p-2 hover:bg-gray-100 rounded-full text-red-500"
                    title="Delete parameter"
                >
                    <TrashIcon />
                </button>
            </div>
        </div>
    );
};

const EvaluationFormEditor = ({ title, selectedProject, onBack, formData = null, onSave = null }) => {
    const initialParameters = formData?.parameters || [
        { id: 1, name: 'Parameter 1', description: '', weightage: 50 },
        { id: 2, name: 'Parameter 2', description: '', weightage: 50 },
    ];

    const [formName, setFormName] = useState(formData?.name || '');
    const [totalWeightage, setTotalWeightage] = useState(formData?.totalWeightage || 100);
    const [parameters, setParameters] = useState(initialParameters);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});

    // Calculate current total weightage
    const currentTotalWeightage = parameters.reduce((sum, param) => sum + (param.weightage || 0), 0);

    const validateForm = () => {
        const newErrors = {};

        if (!formName.trim()) {
            newErrors.formName = 'Form name is required';
        }

        if (totalWeightage <= 0) {
            newErrors.totalWeightage = 'Total weightage must be greater than 0';
        }

        if (parameters.length === 0) {
            newErrors.parameters = 'At least one parameter is required';
        }

        // Check if any parameter has no name
        const hasEmptyNames = parameters.some(param => !param.name.trim());
        if (hasEmptyNames) {
            newErrors.parameterNames = 'All parameters must have names';
        }

        // Check if total weightage matches sum of parameters
        if (currentTotalWeightage !== totalWeightage) {
            newErrors.weightageSum = `Sum of parameter weightages (${currentTotalWeightage}) must equal total weightage (${totalWeightage})`;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (!validateForm()) {
            return;
        }

        setSaving(true);

        // Simulate saving to database
        setTimeout(() => {
            setSaving(false);

            // Show success message
            alert(`Evaluation form "${formName}" saved successfully!`);

            // Call save callback if provided, otherwise just go back
            if (onSave) {
                onSave(formName, totalWeightage, parameters);
            } else {
                onBack();
            }
        }, 1000);
    };

    const addParameter = () => {
        const newParameter = {
            id: Date.now(),
            name: `Parameter ${parameters.length + 1}`,
            description: '',
            weightage: 0
        };
        setParameters([...parameters, newParameter]);
    };

    const duplicateParameter = (id) => {
        const parameterToDuplicate = parameters.find(p => p.id === id);
        if (parameterToDuplicate) {
            const newParameter = {
                ...parameterToDuplicate,
                id: Date.now(),
                name: `${parameterToDuplicate.name} (Copy)`
            };
            const index = parameters.findIndex(p => p.id === id);
            const newParameters = [...parameters];
            newParameters.splice(index + 1, 0, newParameter);
            setParameters(newParameters);
        }
    };

    const deleteParameter = (id) => {
        if (parameters.length > 1) {
            setParameters(parameters.filter(p => p.id !== id));
        } else {
            alert('You must have at least one parameter');
        }
    };

    const updateParameter = (id, updatedParameter) => {
        setParameters(parameters.map(p => p.id === id ? updatedParameter : p));
    };

    return (
        <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">{title}</h2>
            <p className="text-gray-500 mb-6">Edit evaluation form for: <span className="font-semibold text-gray-700">{selectedProject?.name || 'Unknown Project'}</span></p>

            {/* Form Name */}
            <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Form Name <span className="text-red-500">*</span></label>
                <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-secondary ${
                        errors.formName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter evaluation form name"
                />
                {errors.formName && <p className="mt-1 text-sm text-red-500">{errors.formName}</p>}
            </div>

            {/* Total Weightage */}
            <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Total Weightage/Marks <span className="text-red-500">*</span></label>
                <input
                    type="number"
                    value={totalWeightage}
                    onChange={(e) => setTotalWeightage(parseInt(e.target.value) || 0)}
                    min="1"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary ${
                        errors.totalWeightage ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter total weightage for this form"
                />
                {errors.totalWeightage && <p className="mt-1 text-sm text-red-500">{errors.totalWeightage}</p>}

                <div className="mt-2 flex items-center space-x-4 text-sm">
                    <span className="text-gray-600">Current sum: <strong>{currentTotalWeightage}</strong></span>
                    <span className={`font-medium ${currentTotalWeightage === totalWeightage ? 'text-green-600' : 'text-red-600'}`}>
                        {currentTotalWeightage === totalWeightage ? ' Balanced' : '  Unbalanced'}
                    </span>
                </div>
            </div>

            {/* Error Messages */}
            {errors.weightageSum && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">{errors.weightageSum}</div>}
            {errors.parameters && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">{errors.parameters}</div>}
            {errors.parameterNames && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">{errors.parameterNames}</div>}

            {/* Parameters */}
            <div className="space-y-6">
                {parameters.map(parameter => (
                    <EvaluationParameter
                        key={parameter.id}
                        parameter={parameter}
                        updateParameter={updateParameter}
                        deleteParameter={deleteParameter}
                        duplicateParameter={duplicateParameter}
                        totalWeightage={totalWeightage}
                    />
                ))}
            </div>

            {/* Fixed Add Parameter Button */}
            <div className="fixed top-1/2 -translate-y-1/2 right-2 sm:right-8 flex flex-col items-center space-y-2 bg-white p-2 rounded-lg shadow-lg border z-10">
                <button
                    onClick={addParameter}
                    className="p-2 rounded-full hover:bg-gray-100"
                    title="Add parameter"
                >
                    <PlusIcon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                </button>
            </div>

            {/* Save/Cancel Buttons */}
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 mt-8">
                <button
                    onClick={onBack}
                    className="bg-white border border-secondary text-primary font-semibold py-2 px-4 sm:px-6 rounded-lg hover:bg-form order-3 sm:order-1"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-button text-white font-semibold py-2 px-4 sm:px-6 rounded-lg hover:bg-primary order-1 sm:order-3"
                >
                    {saving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </div>
    );
};

export default EvaluationFormEditor;