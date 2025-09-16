import React from 'react';

const ProjectFormsList = ({ onGoToEvents, onBack }) => {
    return (
        <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center min-h-[300px]">
            <h2 className="text-2xl font-bold text-primary mb-2">No events available</h2>
            <p className="text-secondary mb-6">You need to create an event for this project before managing forms.</p>
            <button
                onClick={onGoToEvents}
                className="bg-button text-white font-semibold py-2 px-6 rounded-lg hover:bg-primary hover:text-secondary transition-colors mb-4"
            >
                Go to Events
            </button>
            <button
                onClick={onBack}
                className="px-5 py-2 bg-form text-primary rounded-md hover:bg-secondary/10 transition-colors font-semibold"
            >Back</button>
        </div>
    );
};

export default ProjectFormsList;
