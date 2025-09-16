import React from 'react';
import { CopyIcon, TrashIcon, DragHandleIcon, TitleIcon } from './Icons';

const Question = ({ question, updateQuestion, deleteQuestion, duplicateQuestion }) => {
    const handleInputChange = (e) => updateQuestion(question.id, { ...question, text: e.target.value });
    const handleTypeChange = (e) => {
        const newType = e.target.value;
        let updatedQuestion = { ...question, type: newType };

        // Add default options for multiple-choice and checkboxes if they don't exist
        if ((newType === 'multiple-choice' || newType === 'checkboxes') && (!question.options || question.options.length === 0)) {
            updatedQuestion.options = ['Option 1'];
        }

        updateQuestion(question.id, updatedQuestion);
    };
    const handleOptionChange = (index, value) => {
        const newOptions = [...question.options];
        newOptions[index] = value;
        updateQuestion(question.id, { ...question, options: newOptions });
    };
    const addOption = () => {
        const newOptions = [...question.options, `Option ${question.options.length + 1}`];
        updateQuestion(question.id, { ...question, options: newOptions });
    };
    return (
        <div className="bg-form border-2 border-secondary p-6 rounded-2xl relative">
            <div className="absolute top-1/2 -translate-y-1/2 -left-10"><DragHandleIcon /></div>
            <div className="flex items-center space-x-4 mb-4">
                <input type="text" value={question.text} onChange={handleInputChange} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary"/>
                <select value={question.type} onChange={handleTypeChange} className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-secondary">
                    <option value="short-answer">Short answer</option>
                    <option value="multiple-choice">Multiple choice</option>
                    <option value="paragraph">Paragraph</option>
                    <option value="checkboxes">Checkboxes</option>
                </select>
            </div>
            {question.type === 'short-answer' && <p className="text-gray-500 border-b-2 border-dotted border-gray-400 pb-1 w-1/2">Short answer text</p>}
            {question.type === 'multiple-choice' && (
                <div className="space-y-2">
                    {question.options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <input type="radio" name={`q_${question.id}`} className="form-radio text-secondary" disabled />
                            <input type="text" value={option} onChange={(e) => handleOptionChange(index, e.target.value)} className="flex-1 px-2 py-1 border-none rounded bg-transparent focus:outline-none focus:bg-form" />
                        </div>
                    ))}
                    <button onClick={addOption} className="text-secondary font-semibold hover:text-primary">+ Add options</button>
                </div>
            )}
            {question.type === 'checkboxes' && (
                <div className="space-y-2">
                    {question.options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <input type="checkbox" className="form-checkbox text-secondary" disabled />
                            <input type="text" value={option} onChange={(e) => handleOptionChange(index, e.target.value)} className="flex-1 px-2 py-1 border-none rounded bg-transparent focus:outline-none focus:bg-form" />
                        </div>
                    ))}
                    <button onClick={addOption} className="text-secondary font-semibold hover:text-primary">+ Add options</button>
                </div>
            )}
            <div className="border-t border-gray-300 mt-4 pt-4 flex items-center justify-end space-x-4">
                <button onClick={() => duplicateQuestion(question.id)}><CopyIcon /></button>
                <button onClick={() => deleteQuestion(question.id)}><TrashIcon /></button>
                <div className="w-px h-6 bg-gray-300"></div>
                <label className="flex items-center cursor-pointer">
                    <span className="mr-2 text-primary font-medium">Required</span>
                    <div className="relative">
                        <input type="checkbox" checked={question.required} onChange={() => updateQuestion(question.id, {...question, required: !question.required})} className="sr-only" />
                        <div className={`block w-10 h-6 rounded-full ${question.required ? 'bg-button' : 'bg-gray-300'}`}></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${question.required ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                </label>
            </div>
        </div>
    );
};

export default Question;

