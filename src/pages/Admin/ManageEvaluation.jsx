import React, { useState } from 'react';
import { ArrowLeft, Plus, FileText } from 'lucide-react';

const SAMPLE_FORMS = [
    { id: 1, title: 'IEEE Xtreme' },
    { id: 2, title: 'IEEE Yesist' },
    { id: 3, title: 'IEEE technovita' }
];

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
    const [forms] = useState(SAMPLE_FORMS);
    const [activeForm, setActiveForm] = useState(null);
    const [ratings, setRatings] = useState({});
    const [comments, setComments] = useState({});

    const openForm = (f) => setActiveForm(f);
    const backToList = () => setActiveForm(null);

    const handleRatingChange = (qid, val) => {
        setRatings((s) => ({ ...s, [qid]: val }));
    };

    const handleCommentChange = (qid, val) => {
        setComments((s) => ({ ...s, [qid]: val }));
    };

    if (activeForm) {
        return (
            <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={backToList} className="w-9 h-9 rounded-full flex items-center justify-center bg-white/5 text-[var(--color-text-secondary)] hover:bg-white/10"><ArrowLeft /></button>
                    <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)]">Manage evaluation forms</h1>
                </div>

                <p className="text-[var(--color-text-secondary)] mb-4">View evaluation forms</p>

                <div className="space-y-6">
                    <div className="bg-[var(--color-secondary)] rounded p-4 shadow">
                        <div className="text-[var(--color-text-secondary)] font-medium">Clear presentation with proper documents</div>
                        <RatingScale value={ratings['q1'] || 0} onChange={(v) => handleRatingChange('q1', v)} />
                    </div>

                    <div className="bg-[var(--color-secondary)] rounded p-4 shadow">
                        <div className="text-[var(--color-text-secondary)] font-medium mb-2">What can be added as per the problem statement?</div>
                        <textarea value={comments['q2'] || ''} onChange={(e) => handleCommentChange('q2', e.target.value)} className="w-full h-28 p-4 rounded border border-dashed border-[var(--color-accent)] bg-white/80" />
                    </div>

                    <div className="bg-[var(--color-secondary)] rounded p-4 shadow">
                        <div className="text-[var(--color-text-secondary)] font-medium">Is the solution proposed relevant to the problem statement?</div>
                        <RatingScale value={ratings['q3'] || 0} onChange={(v) => handleRatingChange('q3', v)} />
                    </div>
                </div>

                <div className="flex gap-4 justify-end mt-6">
                    <button className="px-4 py-2 rounded bg-[var(--color-primary)] text-white">Back</button>
                    <button className="px-4 py-2 rounded bg-[var(--color-button-primary)] text-white">Request edit access</button>
                    <button className="px-4 py-2 rounded bg-[var(--color-button-primary)] text-white">Save</button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl w-full font-semibold text-[var(--color-text-secondary)] mb-6">Manage evaluation forms</h1>
            <p className="text-[var(--color-text-secondary)] mb-6">List of forms</p>

            <div className="space-y-4 w-auto ">
                {forms.map((f) => (
                    <div key={f.id} className="bg-[var(--color-secondary)] rounded-lg p-4 shadow flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded bg-white/60 flex items-center justify-center shadow-sm">
                                <FileText size={18} className="text-[var(--color-text-secondary)]" />
                            </div>
                            <div className="text-[var(--color-text-secondary)] font-semibold">{f.title}</div>
                        </div>
                        <button onClick={() => openForm(f)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">
                            <Plus />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
