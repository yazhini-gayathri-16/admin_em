import React, { useState } from 'react';
import FormsList from '../../components/ManageForms/FormsList';
import FormViewer from '../../components/ManageForms/FormViewer';
import SAMPLE_FORMS from '../../data/forms';
import { ArrowLeft } from 'lucide-react';

export default function ManageForms() {
    const [forms] = useState(SAMPLE_FORMS);
    const [selectedForm, setSelectedForm] = useState(null);

    const handleOpenForm = (form) => {
        setSelectedForm(form);
    };

    const handleBackToList = () => {
        setSelectedForm(null);
    };

    if (selectedForm) {
        return (
            <div className="p-6">
                <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)]">Manage Participation forms</h1>
                <FormViewer form={selectedForm} onClose={handleBackToList} />
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-6">Manage Participation forms</h1>
            <p className="text-[var(--color-text-secondary)] mb-6">List of forms</p>

            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12">
                    <FormsList forms={forms} onOpen={handleOpenForm} />
                </div>
            </div>
        </div>
    );
}
