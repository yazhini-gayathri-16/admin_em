import { useState } from "react";
import { ArrowLeft, Plus, Copy, Trash2, GripVertical } from "lucide-react";
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable Question Item Component
function SortableQuestionItem({ question, questionTypes, updateQuestion, deleteQuestion, duplicateQuestion, addOption, updateOption, removeOption }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: question.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} className="bg-[var(--color-secondary)] p-6 rounded-lg relative">
            {/* Question Controls */}
            <div className="absolute top-2 right-2 flex items-center space-x-1 bg-white rounded-lg shadow-sm border border-gray-200 p-1">
                <button
                    onClick={() => duplicateQuestion(question.id)}
                    className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    title="Duplicate question"
                >
                    <Copy className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" />
                </button>
                <button
                    onClick={() => deleteQuestion(question.id)}
                    className="p-1.5 hover:bg-red-100 hover:text-red-600 rounded transition-colors"
                    title="Delete question"
                >
                    <Trash2 className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" />
                </button>
            </div>

            {/* Drag Handle */}
            <div
                className="absolute top-1/2 -left-8 transform -translate-y-1/2 cursor-grab active:cursor-grabbing"
                {...attributes}
                {...listeners}
            >
                <GripVertical className="h-6 w-6 text-gray-400" />
            </div>

            {/* Question Input and Type */}
            <div className="flex space-x-4 mb-4">
                <input
                    type="text"
                    placeholder="Type question"
                    value={question.question}
                    onChange={(e) => updateQuestion(question.id, 'question', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                    value={question.type}
                    onChange={(e) => updateQuestion(question.id, 'type', e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {questionTypes.map(type => (
                        <option key={type.value} value={type.value}>
                            {type.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Question Content */}
            {question.type === "short-answer" && (
                <div className="mb-4">
                    <input
                        type="text"
                        value={question.placeholder || "Short answer text"}
                        disabled
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-500"
                    />
                </div>
            )}

            {question.type === "paragraph" && (
                <div className="mb-4">
                    <textarea
                        placeholder="Long answer text"
                        disabled
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-500 resize-none"
                    />
                </div>
            )}

            {(question.type === "multiple-choice" || question.type === "checkboxes") && (
                <div className="mb-4">
                    {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center space-x-2 mb-2">
                            <input
                                type={question.type === "multiple-choice" ? "radio" : "checkbox"}
                                disabled
                                className="text-gray-400"
                            />
                            <input
                                type="text"
                                value={option}
                                onChange={(e) => updateOption(question.id, optionIndex, e.target.value)}
                                className="flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            {question.options.length > 1 && (
                                <button
                                    onClick={() => removeOption(question.id, optionIndex)}
                                    className="p-1 hover:bg-[var(--color-accent)] rounded transition-colors"
                                >
                                    <Trash2 className="h-3 w-3 text-[var(--color-text-secondary)]" />
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        onClick={() => addOption(question.id)}
                        className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mt-2"
                    >
                        <Plus className="h-4 w-4" />
                        <span>Add options</span>
                    </button>
                </div>
            )}

            {question.type === "dropdown" && (
                <div className="mb-4">
                    <select disabled className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-500">
                        <option>Choose</option>
                        {question.options.map((option, optionIndex) => (
                            <option key={optionIndex} value={option}>{option}</option>
                        ))}
                    </select>
                    <div className="mt-2 space-y-2">
                        {question.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={option}
                                    onChange={(e) => updateOption(question.id, optionIndex, e.target.value)}
                                    className="flex-1 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                />
                                {question.options.length > 1 && (
                                    <button
                                        onClick={() => removeOption(question.id, optionIndex)}
                                        className="p-1 hover:bg-[var(--color-accent)] rounded transition-colors"
                                    >
                                        <Trash2 className="h-3 w-3 text-[var(--color-text-secondary)]" />
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            onClick={() => addOption(question.id)}
                            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
                        >
                            <Plus className="h-4 w-4" />
                            <span>Add option</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Required Toggle */}
            <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        checked={question.required}
                        onChange={(e) => updateQuestion(question.id, 'required', e.target.checked)}
                        className="rounded"
                    />
                    <span className="text-gray-700">Required</span>
                </label>
            </div>
        </div>
    );
}

export default function NewEventForm({ onBack, onSave }) {
    const [formData, setFormData] = useState({
        eventName: '',
        description: ''
    });

    const [questions, setQuestions] = useState([]);
    const [publishingOption, setPublishingOption] = useState("public");

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const questionTypes = [
        { value: "short-answer", label: "Short answer" },
        { value: "paragraph", label: "Paragraph" },
        { value: "multiple-choice", label: "Multiple choice" },
        { value: "checkboxes", label: "Checkboxes" },
        { value: "dropdown", label: "Dropdown" }
    ];

    const addQuestion = (type) => {
        const newQuestion = {
            id: `question-${Date.now()}`,
            type: type,
            question: '',
            required: false,
            options: type === "multiple-choice" || type === "checkboxes" || type === "dropdown"
                ? ['Option 1']
                : []
        };
        setQuestions([...questions, newQuestion]);
    };

    const updateQuestion = (id, field, value) => {
        setQuestions(questions.map(q =>
            q.id === id ? { ...q, [field]: value } : q
        ));
    };

    const deleteQuestion = (id) => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    const duplicateQuestion = (id) => {
        const questionToDuplicate = questions.find(q => q.id === id);
        if (questionToDuplicate) {
            const duplicated = {
                ...questionToDuplicate,
                id: `question-${Date.now()}`,
                question: questionToDuplicate.question + ' (Copy)'
            };
            setQuestions([...questions, duplicated]);
        }
    };

    const addOption = (questionId) => {
        setQuestions(questions.map(q =>
            q.id === questionId
                ? { ...q, options: [...q.options, `Option ${q.options.length + 1}`] }
                : q
        ));
    };

    const updateOption = (questionId, optionIndex, value) => {
        setQuestions(questions.map(q =>
            q.id === questionId
                ? { ...q, options: q.options.map((opt, idx) => idx === optionIndex ? value : opt) }
                : q
        ));
    };

    const removeOption = (questionId, optionIndex) => {
        setQuestions(questions.map(q =>
            q.id === questionId
                ? { ...q, options: q.options.filter((_, idx) => idx !== optionIndex) }
                : q
        ));
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            setQuestions((items) => {
                const oldIndex = items.findIndex((item) => item.id === active.id);
                const newIndex = items.findIndex((item) => item.id === over.id);

                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const handleSave = (isDraft = false) => {
        const eventData = {
            ...formData,
            questions: questions,
            publishingOption,
            isDraft
        };
        onSave(eventData);
    };

    return (
        <div className="h-[88vh] bg-white">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onBack}
                    className="p-2 bg-[var(--color-button-primary)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-button-secondary)] transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <h1 className="text-xl font-semibold">New Event Form</h1>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button className="px-4 py-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-accent)] rounded-lg transition-colors">
                            Preview
                        </button>
                        <button
                            onClick={() => handleSave(true)}
                            className="px-4 py-2 bg-[var(--color-accent)] text-[var(--color-text-secondary)] rounded-lg hover:bg-[var(--color-secondary)] transition-colors"
                        >
                            Save as Draft
                        </button>
                        <button
                            onClick={() => handleSave(false)}
                            className="px-4 py-2 bg-[var(--color-button-primary)] text-white rounded-lg hover:bg-[var(--color-button-secondary)] transition-colors"
                        >
                            Publish
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex h-[88vh]">
                {/* Form Builder */}
                <div className="flex-1 p-8 overflow-y-auto">
                    <div className="max-w-3xl mx-auto">
                        {/* Event Details */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-6">
                            <input
                                type="text"
                                placeholder="Event name"
                                value={formData.eventName}
                                onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                                className="text-2xl font-semibold w-full border-none outline-none placeholder-gray-400 mb-4"
                            />
                            <textarea
                                placeholder="Event description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full border-none outline-none placeholder-gray-400 resize-none"
                                rows={3}
                            />
                        </div>

                        {/* Questions */}
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            <SortableContext
                                items={questions}
                                strategy={verticalListSortingStrategy}
                            >
                                <div className="space-y-4 relative pl-8 mb-6">
                                    {questions.map((question) => (
                                        <SortableQuestionItem
                                            key={question.id}
                                            question={question}
                                            questionTypes={questionTypes}
                                            updateQuestion={updateQuestion}
                                            deleteQuestion={deleteQuestion}
                                            duplicateQuestion={duplicateQuestion}
                                            addOption={addOption}
                                            updateOption={updateOption}
                                            removeOption={removeOption}
                                        />
                                    ))}
                                </div>
                            </SortableContext>
                        </DndContext>

                        {/* Publishing Options */}
                        <div className="bg-[var(--color-secondary)] p-6 rounded-lg">
                            <h3 className="text-lg font-medium text-gray-700 mb-4">Publishing Options</h3>
                            <div className="flex items-center space-x-6">
                                <label className="flex items-center space-x-2">
                                    <input
                                        type="radio"
                                        name="publishing"
                                        value="public"
                                        checked={publishingOption === "public"}
                                        onChange={(e) => setPublishingOption(e.target.value)}
                                        className="text-blue-600"
                                    />
                                    <span className="text-gray-700">Public</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <input
                                        type="radio"
                                        name="publishing"
                                        value="private"
                                        checked={publishingOption === "private"}
                                        onChange={(e) => setPublishingOption(e.target.value)}
                                        className="text-blue-600"
                                    />
                                    <span className="text-gray-700">Private</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="w-80 bg-gray-50 border-l border-gray-200 p-6 h-[88vh] overflow-y-auto">
                    <h3 className="text-lg font-semibold mb-4">Add Questions</h3>
                    <div className="space-y-2">
                        {questionTypes.map((type) => (
                            <button
                                key={type.value}
                                onClick={() => addQuestion(type.value)}
                                className="w-full text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3"
                            >
                                <Plus className="h-4 w-4 text-gray-500" />
                                <span>{type.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}