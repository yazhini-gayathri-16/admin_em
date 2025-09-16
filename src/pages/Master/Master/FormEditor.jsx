import React, { useState } from 'react';
import Question from './Question';
import { PlusIcon, TitleIcon } from './Icons';

const FormEditor = ({ title, selectedProject, onBack, formData = null, onSave = null }) => {
    const initialQuestions = formData?.questions || [
        { id: 1, text: 'Type question', type: 'short-answer', required: true, options: [] },
        { id: 2, text: 'Type question', type: 'multiple-choice', required: false, options: ['Option 1'] },
    ];
    const [questions, setQuestions] = useState(initialQuestions);
    const [formName, setFormName] = useState(formData?.name || '');
    const [saving, setSaving] = useState(false);

    const handleSave = () => {
        // Validate that form has a name
        if (!formName.trim()) {
            alert('Please enter a form name before saving.');
            return;
        }

        setSaving(true);

        // Simulate saving to database
        setTimeout(() => {
            setSaving(false);

            // Show success message
            alert(`Form "${formName}" saved successfully!`);

            // Call save callback if provided, otherwise just go back
            if (onSave) {
                onSave(formName, questions);
            } else {
                onBack();
            }
        }, 1000);
    };
    const addQuestion = () => setQuestions([...questions, { id: Date.now(), text: 'New Question', type: 'short-answer', required: false, options: [] }]);
    const duplicateQuestion = (id) => {
        const questionToDuplicate = questions.find(q => q.id === id);
        if (questionToDuplicate) {
            const newQuestion = { ...questionToDuplicate, id: Date.now() };
            const index = questions.findIndex(q => q.id === id);
            const newQuestions = [...questions];
            newQuestions.splice(index + 1, 0, newQuestion);
            setQuestions(newQuestions);
        }
    };
    const deleteQuestion = (id) => setQuestions(questions.filter(q => q.id !== id));
    const updateQuestion = (id, updatedQuestion) => setQuestions(questions.map(q => q.id === id ? updatedQuestion : q));



    return (
        <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">{title}</h2>
            <p className="text-gray-500 mb-6">Edit forms for: <span className="font-semibold text-gray-700">{selectedProject?.name || 'Unknown Project'}</span></p>
            <input
                className="mb-4 px-4 py-2 border border-gray-300 rounded-lg w-full font-semibold text-lg"
                value={formName}
                onChange={e => setFormName(e.target.value)}
                placeholder="Form name"
            />
            <div className="space-y-6">{questions.map(q => (
                <Question key={q.id} question={q} updateQuestion={updateQuestion} deleteQuestion={deleteQuestion} duplicateQuestion={duplicateQuestion} />
            ))}</div>
            <div className="fixed top-1/2 -translate-y-1/2 right-2 sm:right-8 flex flex-col items-center space-y-2 bg-white p-2 rounded-lg shadow-lg border z-10">
                <button onClick={addQuestion} className="p-2 rounded-full hover:bg-gray-100"><PlusIcon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" /></button>
                <button className="p-2 rounded-full hover:bg-gray-100"><TitleIcon /></button>
            </div>
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 mt-8">
                <button onClick={onBack} className="bg-white border border-secondary text-primary font-semibold py-2 px-4 sm:px-6 rounded-lg hover:bg-form order-3 sm:order-1">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="bg-button text-white font-semibold py-2 px-4 sm:px-6 rounded-lg hover:bg-primary order-1 sm:order-3">{saving ? 'Saving...' : 'Save'}</button>
            </div>
        </div>
    );
};

export default FormEditor;