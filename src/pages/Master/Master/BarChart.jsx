import React from 'react';

const BarChart = () => {
    const data = [
        { year: "'21", registrations: 30, attended: 0 },
        { year: "'22", registrations: 42, attended: 35 },
        { year: "'23", registrations: 40, attended: 26 },
        { year: "'24", registrations: 45, attended: 38 },
        { year: "'25", registrations: 48, attended: 42 },
    ];
    const maxVal = 50;

    return (
        <div className="bg-sky-50 border-2 border-sky-100 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Overall registrations vs attendance</h3>
            <div className="flex justify-between items-end h-64 px-4 pb-4">
                {/* Y-axis labels */}
                <div className="flex flex-col justify-between h-full text-xs text-gray-500 -ml-4">
                    <span>50</span>
                    <span>40</span>
                    <span>30</span>
                    <span>20</span>
                    <span>10</span>
                    <span></span>
                </div>

                {/* Chart bars */}
                <div className="flex-1 flex justify-around items-end h-full border-l border-b border-gray-300/60 pl-2">
                    {data.map(item => (
                        <div key={item.year} className="flex flex-col items-center w-1/6">
                            <div className="w-full flex justify-center items-end gap-1 h-full">
                                <div
                                    className="w-1/3 bg-sky-200 rounded-t-md"
                                    style={{ height: `${(item.registrations / maxVal) * 100}%` }}
                                ></div>
                                <div
                                    className="w-1/3 bg-slate-800 rounded-t-md"
                                    style={{ height: `${(item.attended / maxVal) * 100}%` }}
                                ></div>
                            </div>
                            <span className="text-xs text-gray-600 mt-2">{item.year}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-center items-center space-x-6 mt-4 text-sm text-gray-600">
                <div className="flex items-center">
                    <div className="w-3 h-3 bg-sky-200 rounded-sm mr-2"></div>
                    <span>No. of registrations</span>
                </div>
                <div className="flex items-center">
                    <div className="w-3 h-3 bg-slate-800 rounded-sm mr-2"></div>
                    <span>No. of students attended</span>
                </div>
            </div>
        </div>
    );
};

export default BarChart;
