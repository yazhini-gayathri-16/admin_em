import React from 'react';
import { Plus } from 'lucide-react';

export default function FormItem({ form, onOpen }) {
    return (
        <div className="flex items-center justify-between bg-[var(--color-secondary)] rounded-md shadow-md p-4">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-white/60 flex items-center justify-center shadow-sm">
                    <svg width="18" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="6" y="3" width="10" height="14" rx="1" stroke="#215771" strokeWidth="1.2" />
                        <path d="M8 8H14" stroke="#215771" strokeWidth="1" strokeLinecap="round" />
                        <path d="M8 11H12" stroke="#215771" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                </div>
                <div className="text-[var(--color-text-secondary)] font-semibold">{form.title}</div>
            </div>
            <button onClick={onOpen} className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">
                <Plus />
            </button>
        </div>
    );
}
