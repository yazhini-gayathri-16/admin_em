import React from 'react';

const FunnelChart = () => {
    const data = [
        { label: "No. of registrations", value: 87, color: 'fill-sky-400', points: "0,0 500,0 450,60 50,60", y: 35 },
        { label: "No. of presentations selected", value: 50, color: 'fill-sky-500', points: "50,60 450,60 400,120 100,120", y: 95 },
        { label: "No. of attendees", value: 43, color: 'fill-sky-600', points: "100,120 400,120 350,180 150,180", y: 155 },
        { label: "next round participants", value: 10, color: 'fill-sky-700', points: "150,180 350,180 300,240 200,240", y: 215 },
        { label: "finalists", value: 5, color: 'fill-sky-800', points: "200,240 300,240 250,300", y: 265 },
    ];

    return (
        <div className="bg-sky-50 border-2 border-sky-100 p-8 rounded-2xl flex justify-center">
            <svg viewBox="0 0 500 300" className="w-full max-w-lg">
                {data.map((item, index) => (
                    <g key={index}>
                        <polygon points={item.points} className={item.color} />
                        <text x="250" y={item.y} textAnchor="middle" fill="white" className="font-semibold text-sm">
                            {item.label}
                        </text>
                        <text x="250" y={item.y + 20} textAnchor="middle" fill="white" className="font-bold text-xl">
                            {item.value}
                        </text>
                    </g>
                ))}
                {/* Adding thin white separator lines */}
                <line x1="50" y1="60" x2="450" y2="60" stroke="white" strokeWidth="2" />
                <line x1="100" y1="120" x2="400" y2="120" stroke="white" strokeWidth="2" />
                <line x1="150" y1="180" x2="350" y2="180" stroke="white" strokeWidth="2" />
                <line x1="200" y1="240" x2="300" y2="240" stroke="white" strokeWidth="2" />
            </svg>
        </div>
    );
};

export default FunnelChart;
