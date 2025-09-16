import React, { useState, useEffect } from 'react';
import { TrashIcon } from './Icons';
import { db } from '../../../firebase';
import { collection, getDocs, deleteDoc, doc, getDoc } from 'firebase/firestore';

const EventList = ({ onAnalyze }) => {
    const [events, setEvents] = useState([]);
    const [projects, setProjects] = useState([]);

    // Fetch events and projects on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch projects first
                const projectSnapshot = await getDocs(collection(db, 'projects'));
                const projectList = projectSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setProjects(projectList);

                // Fetch all events
                const eventSnapshot = await getDocs(collection(db, 'events'));
                const eventList = eventSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

                // For each event, get the project name
                const eventsWithProject = await Promise.all(eventList.map(async (event) => {
                    if (event.projectId) {
                        try {
                            const projectDoc = await getDoc(doc(db, 'projects', event.projectId));
                            if (projectDoc.exists()) {
                                return {
                                    ...event,
                                    projectName: projectDoc.data().name
                                };
                            }
                        } catch (error) {
                            console.error("Error fetching project for event:", error);
                        }
                    }
                    return {
                        ...event,
                        projectName: 'Unknown Project'
                    };
                }));

                setEvents(eventsWithProject);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, []);

    const handleDelete = async (e, eventId) => {
        e.stopPropagation(); // Prevent triggering the analyze action
        try {
            await deleteDoc(doc(db, 'events', eventId));
            setEvents(events.filter(event => event.id !== eventId));
        } catch (error) {
            console.error("Error deleting event:", error);
            alert("Failed to delete event. Please try again.");
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Events</h2>
                <p className="text-gray-500 mb-6">List of events</p>
            </div>

            <div className="space-y-3">
                {events.length === 0 ? (
                    <div className="bg-blue-50 p-4 rounded-lg text-center text-gray-500">
                        No events found
                    </div>
                ) : (
                    events.map(event => (
                        <div
                            key={event.id}
                            className="bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="text-gray-800 font-semibold text-lg mb-1">{event.name}</div>
                                    <div className="text-gray-600 text-sm mb-2">
                                        <span className="font-medium">Project:</span> {event.projectName}
                                    </div>
                                    {event.description && (
                                        <div className="text-gray-600 text-sm mb-2">
                                            <span className="font-medium">Description:</span> {event.description}
                                        </div>
                                    )}
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                        {event.date && (
                                            <span>
                                                <span className="font-medium">Date:</span> {new Date(event.date).toLocaleDateString()}
                                            </span>
                                        )}
                                        {event.location && (
                                            <span>
                                                <span className="font-medium">Location:</span> {event.location}
                                            </span>
                                        )}
                                        {event.status && (
                                            <span>
                                                <span className="font-medium">Status:</span>
                                                <span className={`ml-1 px-2 py-1 rounded-full text-xs ${
                                                    event.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                                                    event.status === 'ongoing' ? 'bg-green-100 text-green-800' :
                                                    event.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                                                </span>
                                            </span>
                                        )}
                                        {event.capacity && (
                                            <span>
                                                <span className="font-medium">Capacity:</span> {event.participants || 0}/{event.capacity}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 ml-4">
                                    <button
                                        onClick={() => onAnalyze(event)}
                                        className="bg-slate-700 text-white text-xs font-medium py-2 px-4 rounded hover:bg-slate-800 transition-colors"
                                    >
                                        Analyze
                                    </button>
                                    <button
                                        onClick={(e) => handleDelete(e, event.id)}
                                        className="text-gray-500 hover:text-red-600 transition-colors p-1"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="flex justify-end mt-6 space-x-3">
                <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
                    Back
                </button>
                <button className="bg-slate-800 text-white px-4 py-2 rounded-md hover:bg-slate-700 transition-colors">
                    Save
                </button>
            </div>
        </div>
    );
};

export default EventList;
