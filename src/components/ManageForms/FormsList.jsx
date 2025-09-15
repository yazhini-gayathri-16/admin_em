import React from 'react';
import FormItem from './FormItem';

export default function FormsList({ forms, onOpen }) {
    return (
        <div className="space-y-4">
            {forms.map((f) => (
                <FormItem key={f.id} form={f} onOpen={() => onOpen(f)} />
            ))}
        </div>
    );
}
