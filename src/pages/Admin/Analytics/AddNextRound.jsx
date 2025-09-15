import React from 'react';
import { useNavigate } from 'react-router-dom';
import NewEventForm from '../../../components/NewEventForm';

export default function AddNextRound() {
    const navigate = useNavigate();

    const handleSave = (eventData) => {
        // For now, just log the data. Replace with API call when available.
        console.log('Next round form saved:', eventData);
        // Navigate back to analytics overview after save
        navigate('/admin/analytics');
    };

    const handleBack = () => {
        navigate('/admin/analytics');
    };

    return (
        <div className="p-0">
            <NewEventForm onBack={handleBack} onSave={handleSave} />
        </div>
    );
}
