import React from 'react';

export default function CollectFeedback() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-1">Collect feedback</h1>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">Techno symposium 2025</p>

            <div className="space-y-4">
                {[1, 2].map(i => (
                    <div key={i} className="bg-[var(--color-secondary)] rounded-md p-6 shadow border border-[var(--color-accent)]">
                        <div className="bg-white rounded p-3">Feedback form card {i} placeholder</div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-6">
                <button className="bg-[var(--color-button-primary)] text-white px-6 py-2 rounded-md">Save</button>
            </div>
        </div>
    );
}
