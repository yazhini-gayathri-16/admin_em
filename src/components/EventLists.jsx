import React from 'react';
import { BarChart2, Edit3, Trash2 } from 'lucide-react';

export default function EventsList({ onEventClick }) {
  const events = ['Techno symposium 2025', 'NCC students camp', 'IEEE 24 hrs hackathon'];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-[var(--color-text-secondary)] mb-2">Events</h2>
      <p className="text-[var(--color-text-secondary)] mb-6">List of events</p>

      <div className="space-y-4">
        {events.map((event, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-[var(--color-secondary)] px-4 py-3 rounded-lg shadow hover:bg-[var(--color-accent)] transition-colors"
          >
            <button
              onClick={() => onEventClick(event)}
              className="text-left flex-1 font-semibold text-[var(--color-text-secondary)]"
            >
              {event}
            </button>

            <div className="flex items-center gap-3 ml-4">
              <button title="Analyze" className="bg-[var(--color-button-primary)] hover:opacity-90 text-white font-semibold text-sm px-3 py-1 rounded flex items-center gap-2">
                <BarChart2 size={16} />
                <span>Analyze</span>
              </button>
              <button title="Edit" className="p-2 rounded hover:bg-white/5 text-[var(--color-text-secondary)]">
                <Edit3 size={18} />
              </button>
              <button title="Delete" className="p-2 rounded hover:bg-white/5 text-[var(--color-text-secondary)]">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}