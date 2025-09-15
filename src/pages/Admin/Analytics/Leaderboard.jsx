import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Leaderboard() {
    const entries = [
        { no: 1, name: 'Team Alpha', dept: 'CSE', score: 92, pos: '1st' },
        { no: 2, name: 'Team Beta', dept: 'ECE', score: 88, pos: '2nd' },
        { no: 3, name: 'Team Gamma', dept: 'EEE', score: 85, pos: '3rd' },
        { no: 4, name: 'Team Delta', dept: 'MECH', score: 79, pos: '4th' },
    ];

    const [showConfirm, setShowConfirm] = useState(false);

    const handlePublish = () => setShowConfirm(true);
    const handleConfirm = (yes) => {
        setShowConfirm(false);
        console.log('Publish confirmed:', yes);
        // implement publish action when yes === true
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h1 className="text-xl font-semibold text-[var(--color-text-secondary)]">Leaderboard</h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">Techno symposium 2025</p>
                </div>

                {/* Filter Dropdown */}
                <select className="border border-[var(--color-accent)] rounded-md px-3 py-2 text-sm bg-white text-[var(--color-text-secondary)]">
                    <option>Jury evaluation</option>
                    <option>AI evaluation</option>
                    <option>Cumulative results</option>
                </select>
            </div>

            {/* Table */}
            <div className="overflow-x-auto border border-[var(--color-accent)] rounded-md">
                <table className="w-full text-left">
                    <thead className="bg-[var(--color-secondary)] text-[var(--color-text-secondary)] text-sm">
                        <tr>
                            <th className="px-4 py-2 w-12"></th>
                            <th className="px-4 py-2 w-16">S.no</th>
                            <th className="px-4 py-2">Team name</th>
                            <th className="px-4 py-2">Department</th>
                            <th className="px-4 py-2">Jury Evaluated scores</th>
                            <th className="px-4 py-2">Position</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.map((e) => (
                            <tr key={e.no} className={`border-b`}>
                                <td className="px-4 py-3">
                                    <input type="checkbox" className="w-4 h-4" />
                                </td>
                                <td className="px-4 py-3">{e.no}</td>
                                <td className="px-4 py-3 text-[var(--color-text-secondary)]">{e.name}</td>
                                <td className="px-4 py-3 text-[var(--color-text-secondary)]">{e.dept}</td>
                                <td className="px-4 py-3 text-[var(--color-text-secondary)]">{e.score}</td>
                                <td className="px-4 py-3 text-[var(--color-text-secondary)]">{e.pos}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end mt-6 gap-4">
                <Link to="/admin/analytics/add-next-round">
                    <button className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md">
                        Add next round
                    </button>
                </Link>
                <button onClick={handlePublish} className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-2 rounded-md">
                    Publish results
                </button>
            </div>

            {/* Confirm modal */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-[var(--color-secondary)] p-6 rounded-md shadow-lg w-3/5 max-w-lg">
                        <h3 className="text-center text-lg font-semibold text-[var(--color-text-secondary)] mb-4">Do you want to send participation mail to all the unselected teams?</h3>
                        <div className="flex justify-center gap-6">
                            <button onClick={() => handleConfirm(true)} className="bg-[var(--color-button-primary)] text-white px-6 py-2 rounded-md">Yes</button>
                            <button onClick={() => handleConfirm(false)} className="bg-[var(--color-button-primary)] text-white px-6 py-2 rounded-md">No</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
