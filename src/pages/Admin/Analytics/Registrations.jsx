import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Registrations() {
    const departments = [
        ['CSE', 36],
        ['CCE', 26],
        ['EEE', 11],
        ['ECE', 32],
        ['MECH', 8],
        ['AIDS', 18],
    ];

    // Bar chart data — realistic, clean styling
    const barData = {
        labels: ['2019', '2020', '2021', '2022', '2023'],
        datasets: [
            {
                label: 'Registrations',
                data: [18, 24, 30, 36, 42],
                backgroundColor: '#cce4ff', // lighter for registrations
                borderRadius: 6,
                barThickness: 28,
            },
            {
                label: 'Attendance',
                data: [16, 21, 27, 33, 39],
                backgroundColor: '#215771',
                borderRadius: 6,
                barThickness: 28,
            }
        ],
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    boxWidth: 12,
                    boxHeight: 12,
                    padding: 12,
                    color: '#31383F'
                }
            },
            tooltip: {
                backgroundColor: '#fff',
                titleColor: '#0A2C3C',
                bodyColor: '#31383F',
                borderColor: '#e6f4fb',
                borderWidth: 1
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                suggestedMax: 50,
                ticks: {
                    stepSize: 10,
                    color: '#6b7280'
                },
                grid: {
                    color: 'rgba(33,87,113,0.06)',
                    borderDash: [4, 4]
                }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: '#31383F'
                }
            }
        },
        elements: {
            bar: {
                borderSkipped: false,
            }
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-2">Registration dashboard</h1>
            <p className="text-sm text-[var(--color-text-secondary)] mb-6">Techno symposium 2025</p>

            <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                    {/* Bar Chart Section */}
                    <div className="bg-white rounded-lg p-4 shadow border border-[var(--color-accent)]">
                        <h3 className="font-medium text-[var(--color-text-secondary)] mb-4">Overall registrations vs attendance</h3>
                        <div className="bg-[var(--color-secondary)] rounded-md p-4" style={{ height: '250px' }}>
                            <Bar data={barData} options={barOptions} />
                        </div>
                    </div>

                    {/* Pyramid Chart Section */}
                    <div className="bg-white rounded-lg p-4 shadow border border-[var(--color-accent)]">
                        <div className="bg-[var(--color-secondary)] rounded-md p-4 h-48 relative flex items-center justify-center">
                            {/* SVG Pyramid/Funnel - clean accurate numbers */}
                            <svg width="420" height="160" viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg">
                                <g transform="translate(10,8)">
                                    {/* Levels: widths proportional to values */}
                                    <rect x="110" y="0" width="200" height="28" fill="#8b5e34" rx="6" />
                                    <text x="210" y="18" fill="#fff" fontSize="12" fontFamily="Poppins" textAnchor="middle">No. of registrations: 87</text>

                                    <rect x="130" y="34" width="160" height="28" fill="#a16207" rx="6" />
                                    <text x="210" y="52" fill="#fff" fontSize="12" fontFamily="Poppins" textAnchor="middle">Presentations selected: 60</text>

                                    <rect x="150" y="68" width="120" height="28" fill="#c08400" rx="6" />
                                    <text x="210" y="86" fill="#fff" fontSize="12" fontFamily="Poppins" textAnchor="middle">Preliminary: 43</text>

                                    <rect x="180" y="102" width="60" height="28" fill="#d97706" rx="6" />
                                    <text x="210" y="120" fill="#fff" fontSize="12" fontFamily="Poppins" textAnchor="middle">Next round: 10</text>

                                    <rect x="200" y="136" width="20" height="18" fill="#f59e0b" rx="4" />
                                    <text x="210" y="148" fill="#fff" fontSize="12" fontFamily="Poppins" textAnchor="middle">Finals: 5</text>
                                </g>
                            </svg>
                        </div>
                    </div>

                    {/* Team Details Table */}
                    <div className="bg-white rounded-lg p-4 shadow border border-[var(--color-accent)]">
                        <h3 className="font-medium text-[var(--color-text-secondary)] mb-4">Registered team details</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left text-sm text-[var(--color-text-secondary)] border-b">
                                        <th className="pb-2">S.no</th>
                                        <th className="pb-2">Team name</th>
                                        <th className="pb-2">Team lead</th>
                                        <th className="pb-2">Mail ID</th>
                                        <th className="pb-2">Department</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[1, 2, 3, 4].map(i => (
                                        <tr key={i}>
                                            <td colSpan="5" className="py-2">
                                                <div className="bg-[var(--color-secondary)] rounded-md p-3 h-8"></div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <aside className="space-y-6">
                    <div className="bg-white rounded-lg p-4 shadow border border-[var(--color-accent)]">
                        <h4 className="font-medium text-[var(--color-text-secondary)] mb-3">Registrations as per departments</h4>
                        <div className="space-y-2">
                            <div className="text-sm text-[var(--color-text-secondary)] flex justify-between px-3 py-1">
                                <span>Department</span>
                                <span>no. of Registrations</span>
                            </div>
                            {departments.map(([d, n]) => (
                                <div key={d} className="bg-[var(--color-secondary)] rounded-md p-3 flex justify-between">
                                    <span className="text-[var(--color-text-secondary)]">{d}</span>
                                    <span className="text-[var(--color-text-secondary)]">{n}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>

            <div className="flex justify-end mt-6">
                <button className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-6 py-2 rounded-md">
                    Back
                </button>
            </div>
        </div>
    );
}
