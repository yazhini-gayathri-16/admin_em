import React from 'react';

const rows = [
    ['1', 'Tech rockerz', 'CCE', 'mail1@example.com', '1st'],
    ['2', 'Shipwreck', 'CSE', 'mail2@example.com', '2nd'],
    ['3', 'Team alpha', 'CCE', 'mail3@example.com', '3rd'],
];

export default function Results() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-1">Results</h1>
            <p className="text-sm text-[var(--color-text-secondary)] mb-4">Techno symposium 2025</p>

            <div className="flex justify-end mb-4">
                <button className="bg-[var(--color-button-primary)] text-white px-3 py-1 rounded-md">Edit results</button>
            </div>

            <div className="space-y-3">
                {rows.map(r => (
                    <div key={r[0]} className="bg-[var(--color-secondary)] rounded-md p-4 flex justify-between items-center">
                        <div className="flex items-center gap-6">
                            <div className="w-8 text-center text-[var(--color-text-secondary)]">{r[0]}</div>
                            <div className="w-64 text-[var(--color-text-secondary)]">{r[1]}</div>
                            <div className="w-36 text-[var(--color-text-secondary)]">{r[2]}</div>
                            <div className="w-48 text-[var(--color-text-secondary)]">{r[3]}</div>
                        </div>
                        <div className="text-[var(--color-text-secondary)]">{r[4]}</div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-6">
                <button className="bg-[var(--color-button-primary)] text-white px-6 py-2 rounded-md">Back</button>
            </div>
        </div>
    );
}
