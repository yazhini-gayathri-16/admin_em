import React, { useState } from 'react';
import EventList from './EventList';
import EventAnalysis from './EventAnalysis';

const Events = () => {
    const [view, setView] = useState('list'); // 'list' or 'analysis'
    const [selectedEvent, setSelectedEvent] = useState(null);

    const handleAnalyze = (event) => {
        setSelectedEvent(event);
        setView('analysis');
    };

    const handleBack = () => {
        setView('list');
        setSelectedEvent(null);
    };

    if (view === 'analysis') {
        return <EventAnalysis event={selectedEvent} onBack={handleBack} />;
    }

    return <EventList onAnalyze={handleAnalyze} />;
};

export default Events;

