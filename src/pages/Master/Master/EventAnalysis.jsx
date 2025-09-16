import React from 'react';
import BarChart from './BarChart';
import FunnelChart from './FunnelChart';

const EventAnalysis = ({ event, onBack }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Admin analysis</h2>
                    <p className="text-xl text-gray-600">{event.name}</p>
                </div>
                <button
                    onClick={onBack}
                    className="bg-slate-800 text-white font-semibold py-2 px-6 rounded-lg hover:bg-slate-700"
                >
                    Back
                </button>
            </div>

            <div className="space-y-8">
                <div className="grid grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm">Total Registrations</h3>
                        <p className="text-2xl font-bold text-gray-800 mt-1">2,457</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm">Attendance Rate</h3>
                        <p className="text-2xl font-bold text-gray-800 mt-1">86%</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm">Event Duration</h3>
                        <p className="text-2xl font-bold text-gray-800 mt-1">3 Days</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm">Average Rating</h3>
                        <p className="text-2xl font-bold text-gray-800 mt-1">4.8/5</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <BarChart />
                    <FunnelChart />
                </div>
            </div>
        </div>
    );
};

export default EventAnalysis;
