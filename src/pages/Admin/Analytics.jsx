import React from 'react';

const events = [
    'Techno symposium 2025',
    'NCC students camp',
    'IEEE 24 hrs hackathon'
];

export default function Analytics() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-6">List of events</h1>

            <div className="space-y-4 max-w-4xl">
                {events.map((event, index) => (
                    <div key={index} className="bg-[var(--color-secondary)] rounded-lg p-4 shadow border border-[var(--color-accent)]">
                        <h3 className="text-lg font-medium text-[var(--color-text-secondary)]">{event}</h3>
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-8">
                <button className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-6 py-2 rounded-md">
                    Back
                </button>
            </div>
        </div>
    );
}
