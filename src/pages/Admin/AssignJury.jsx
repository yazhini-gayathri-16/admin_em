import React, { useState } from 'react';
import { Plus, Trash2, UserPlus } from 'lucide-react';

const AssignJury = () => {
    const [juries, setJuries] = useState([
        {
            id: 1,
            name: 'Sarah',
            department: 'Computer science engineering department',
            email: 'sarah@example.com',
            avatar: 'S'
        },
        {
            id: 2,
            name: 'Abhi',
            department: 'Computer science engineering department',
            email: 'abhi@example.com',
            avatar: 'A'
        },
        {
            id: 3,
            name: 'Farookh',
            department: 'Computer science engineering department',
            email: 'farookh@example.com',
            avatar: 'F'
        }
    ]);

    const [assignedIds, setAssignedIds] = useState([1, 2, 3]);
    const [singleSelectedId, setSingleSelectedId] = useState(null);
    const [showJuriesList, setShowJuriesList] = useState(false);
    const [selectedJuries, setSelectedJuries] = useState([]);

    const removeJury = (id) => {
        setJuries(juries.filter(jury => jury.id !== id));
    };

    const toggleAssign = (id) => {
        setAssignedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
    };

    const clearSelection = () => setSingleSelectedId(null);

    const handleAddJuriesClick = () => {
        setShowJuriesList(!showJuriesList);
    };

    const handleJurySelection = (juryId) => {
        setSelectedJuries(prev => {
            if (prev.includes(juryId)) {
                return prev.filter(id => id !== juryId);
            } else {
                return [...prev, juryId];
            }
        });
    };

    const handleBack = () => {
        console.log('Back clicked');
    };

    const handleSkip = () => {
        console.log('Skip clicked');
    };

    const handleNotifyJury = () => {
        console.log('Notify jury clicked');
    };

    return (
        <div className="p-6">
            <div className="max-w-5xl">
                <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-6">Manage juries</h1>

                <div className="mb-4">
                    <h2 className="text-lg font-medium text-[var(--color-text-secondary)] mb-3">List of juries</h2>

                    <button
                        onClick={handleAddJuriesClick}
                        className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium mb-4"
                    >
                        <Plus size={16} />
                        {showJuriesList ? 'Close juries list' : 'Add juries'}
                    </button>
                </div>

                {/* Juries list */}
                {showJuriesList && (
                    <div className="ml-6 md:ml-12 lg:ml-20">
                        <div className="bg-[var(--color-secondary)] rounded-lg p-6 shadow-lg">
                            <div className="bg-white rounded-md p-3 h-56 overflow-y-auto border border-[var(--color-accent)]">
                                <div className="space-y-3">
                                    {juries.map((jury) => {
                                        const isSelected = selectedJuries.includes(jury.id);
                                        return (
                                            <div key={jury.id} className="bg-white/80 rounded-md p-3 flex items-center justify-between border border-[var(--color-accent)]">
                                                <div className="flex items-center gap-3">
                                                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(jury.name)}&background=0A2C3C&color=fff`} alt={jury.name} className="w-8 h-8 rounded-full" />
                                                    <div>
                                                        <h3 className="font-semibold text-[var(--color-text-secondary)]">{jury.name}</h3>
                                                        <p className="text-sm text-[var(--color-text-secondary)]">{jury.department}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={isSelected}
                                                        onChange={() => handleJurySelection(jury.id)}
                                                        className="w-4 h-4 text-[var(--color-button-primary)] bg-white border border-[var(--color-accent)] rounded focus:ring-[var(--color-button-primary)]"
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-4">
                                <div>
                                    <span className="text-sm text-[var(--color-text-secondary)]">
                                        {selectedJuries.length} jury(ies) selected
                                    </span>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setShowJuriesList(false)}
                                        className="bg-white border border-[var(--color-accent)] text-[var(--color-text-secondary)] px-4 py-1.5 rounded-md text-sm hover:bg-white/90"
                                    >
                                        Done
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Selected juries display when list is closed */}
                {!showJuriesList && selectedJuries.length > 0 && (
                    <div className="ml-6 md:ml-12 lg:ml-20">
                        <div className="bg-[var(--color-secondary)] rounded-lg p-6 shadow-lg">
                            <h3 className="text-lg font-medium text-[var(--color-text-secondary)] mb-4">Selected Juries</h3>
                            <div className="bg-white rounded-md p-3 border border-[var(--color-accent)]">
                                <div className="space-y-3">
                                    {selectedJuries.map(id => {
                                        const jury = juries.find(j => j.id === id);
                                        if (!jury) return null;
                                        return (
                                            <div key={`selected-${id}`} className="bg-white/80 rounded-md p-3 flex items-center justify-between border border-[var(--color-accent)]">
                                                <div className="flex items-center gap-3">
                                                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(jury.name)}&background=0A2C3C&color=fff`} alt={jury.name} className="w-8 h-8 rounded-full" />
                                                    <div>
                                                        <h3 className="font-semibold text-[var(--color-text-secondary)]">{jury.name}</h3>
                                                        <p className="text-sm text-[var(--color-text-secondary)]">{jury.department}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => handleJurySelection(jury.id)}
                                                        className="p-2 rounded-md bg-red-500 text-white hover:bg-red-600"
                                                        aria-label={`Remove ${jury.name}`}
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom navigation buttons */}
                <div className="flex justify-center gap-4 mt-8">
                    <button
                        onClick={handleBack}
                        className="bg-[var(--color-button-primary)] hover:bg-[var(--color-button-secondary)] text-white px-8 py-2 rounded-md font-medium"
                    >
                        Back
                    </button>
                    <button
                        onClick={handleSkip}
                        className="bg-[var(--color-button-primary)] hover:bg-[var(--color-button-secondary)] text-white px-8 py-2 rounded-md font-medium"
                    >
                        Skip
                    </button>
                    <button
                        onClick={handleNotifyJury}
                        className="bg-[var(--color-button-primary)] hover:bg-[var(--color-button-secondary)] text-white px-8 py-2 rounded-md font-medium"
                    >
                        Notify jury
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AssignJury;
