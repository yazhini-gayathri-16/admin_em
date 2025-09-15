import React from 'react';

export default function FormViewer({ form, onClose }) {
    if (!form) return null;

    return (
        <div className="space-y-6">
            <div className="bg-[var(--color-secondary)] rounded-md shadow p-6">
                <h2 className="text-lg font-semibold text-[var(--color-text-secondary)]">{form.title}</h2>
                <p className="text-sm text-[var(--color-text-secondary)] mt-2">{form.description}</p>
            </div>

            <div className="space-y-4">
                {form.questions.map((q, idx) => (
                    <div key={q.id} className="bg-white/60 rounded p-4 shadow-inner border border-dashed border-[var(--color-accent)]">
                        <div className="text-sm text-[var(--color-text-secondary)] font-medium">{idx + 1}. {q.question}</div>
                        {q.type === 'text' && (
                            <div className="mt-2 text-[var(--color-text-secondary)]">{q.placeholder || 'Text answer'}</div>
                        )}
                        {q.type === 'radio' && (
                            <ul className="mt-2 ml-4 list-disc text-[var(--color-text-secondary)]">
                                {q.options.map((o, i) => <li key={i}>{o}</li>)}
                            </ul>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex gap-4 justify-end">
                <button onClick={onClose} className="px-4 py-2 bg-[var(--color-primary)] text-white rounded">Back</button>
                <button className="px-4 py-2 bg-[var(--color-button-primary)] text-white rounded">Request edit access</button>
                <button className="px-4 py-2 bg-[var(--color-button-primary)] text-white rounded">Save</button>
            </div>
        </div>
    );
}
