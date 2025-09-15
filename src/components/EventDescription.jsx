import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function EventDescription({ event, onBack }) {
  const eventDetails = {
    'Techno symposium 2025': {
      date: 'March 15-17, 2025',
      organizer: 'Technical Department',
      description:
        'Annual technology symposium featuring latest innovations in AI, IoT, and sustainable technology solutions.'
    },
    'NCC students camp': {
      date: 'April 10-15, 2025',
      organizer: 'NCC Unit',
      description:
        'Leadership and character development camp for NCC cadets with outdoor activities and team building exercises.'
    },
    'IEEE 24 hrs hackathon': {
      date: 'May 20-21, 2025',
      organizer: 'IEEE Student Chapter',
      description:
        'Intensive 24-hour coding competition focusing on solving real-world problems using cutting-edge technologies.'
    }
  };

  const details = eventDetails[event] || {
    date: 'TBA',
    organizer: 'TBA',
    description: 'Event details will be updated soon.'
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} aria-label="Back" className="w-9 h-9 rounded-full flex items-center justify-center bg-white/5 text-[var(--color-text-secondary)] hover:bg-white/10">
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-2xl font-semibold text-[var(--color-text-secondary)]">Event Details</h1>
      </div>

      <div className="bg-[var(--color-secondary)] rounded-lg p-6 shadow">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text-secondary)]">Event name:</h2>
            <p className="text-[var(--color-text-secondary)]">{event}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text-secondary)]">Event details:</h2>
            <p className="text-[var(--color-text-secondary)]">{details.description}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text-secondary)]">Date:</h2>
            <p className="text-[var(--color-text-secondary)]">{details.date}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text-secondary)]">Organized by:</h2>
            <p className="text-[var(--color-text-secondary)]">{details.organizer}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button className="bg-[var(--color-button-primary)] hover:opacity-90 text-white px-4 py-2 rounded">Add next round</button>
      </div>
    </div>
  );
}
