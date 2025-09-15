import React, { useState } from 'react';
import EventsList from '../../components/EventLists';
import EventDescription from '../../components/EventDescription';

export default function Events() {
    const [selectedEvent, setSelectedEvent] = useState(null);

    const handleEventClick = (event) => {
        setSelectedEvent(event);
    };

    const handleBack = () => {
        setSelectedEvent(null);
    };

    if (selectedEvent) {
        return <EventDescription event={selectedEvent} onBack={handleBack} />;
    }

    return <EventsList onEventClick={handleEventClick} />;
}
