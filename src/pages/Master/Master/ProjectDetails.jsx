import React, { useState, useEffect } from 'react';
import { ArrowLeftIcon, CalendarIcon, UserIcon, TagIcon } from './Icons';
import { db } from '../../../firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

const ProjectDetails = ({ project, onBack, admins = [] }) => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    // Format date helper
    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            return dateString;
        }
    };

    // Get assigned admins for this project
    const assignedAdmins = admins.filter(admin => project.adminIds?.includes(admin.id));

    // Fetch events for this project
    useEffect(() => {
        const fetchProjectEvents = async () => {
            if (!project.id) return;

            try {
                const eventsQuery = query(
                    collection(db, 'events'),
                    where('projectId', '==', project.id)
                );
                const snapshot = await getDocs(eventsQuery);
                const projectEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setEvents(projectEvents);
            } catch (error) {
                console.error('Error fetching project events:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjectEvents();
    }, [project.id]);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'upcoming': return 'bg-blue-100 text-blue-800';
            case 'ongoing': return 'bg-green-100 text-green-800';
            case 'completed': return 'bg-gray-100 text-gray-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4 space-y-6">
            {/* Header with back button */}
            <div className="flex items-center space-x-4">
                <button
                    onClick={onBack}
                    className="flex items-center text-gray-600 hover:text-gray-800 transition-colors px-4 py-2 rounded-lg hover:bg-gray-100"
                >
                    <ArrowLeftIcon className="w-5 h-5 mr-2" />
                    Back to Dashboard
                </button>
            </div>

            {/* Project Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                    <div className="flex-1">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
                            {project.title || project.name}
                        </h1>
                        {/* Keywords moved here */}
                        {project.keywords && project.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.keywords.map((keyword, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                    >
                                        {keyword}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                    {assignedAdmins.length > 0 && (
                        <div className="flex items-center space-x-2">
                            <UserIcon className="w-5 h-5 text-gray-500" />
                            <div className="flex -space-x-2">
                                {assignedAdmins.slice(0, 3).map((admin) => (
                                    <img
                                        key={admin.id}
                                        src={admin.photoURL || admin.profilePicture || 'https://i.pravatar.cc/150?img=1'}
                                        alt={admin.name}
                                        className="w-8 h-8 rounded-full border-2 border-white"
                                        title={admin.name}
                                    />
                                ))}
                                {assignedAdmins.length > 3 && (
                                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                                        +{assignedAdmins.length - 3}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Project Description */}
                {project.description && (
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">Description</h3>
                        <p className="text-gray-600 leading-relaxed text-base">{project.description}</p>
                    </div>
                )}

                {/* Timeline Section */}
                <div className="mb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-4">
                            <CalendarIcon className="w-5 h-5 mr-2" />
                            Timeline
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center space-x-3">
                                <span className="text-gray-600 font-medium">Start Date:</span>
                                <span className="text-gray-800">{formatDate(project.startDate)}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <span className="text-gray-600 font-medium">End Date:</span>
                                <span className="text-gray-800">{formatDate(project.endDate)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Assigned Admins List */}
                {assignedAdmins.length > 0 && (
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Assigned Admins</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {assignedAdmins.map((admin) => (
                                <div key={admin.id} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <img
                                        src={admin.photoURL || admin.profilePicture || 'https://i.pravatar.cc/150?img=1'}
                                        alt={admin.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <div className="font-medium text-gray-800 truncate">{admin.name}</div>
                                        {admin.email && (
                                            <div className="text-sm text-gray-500 truncate">{admin.email}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Events Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">Project Events</h2>

                {loading ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                        <p className="text-gray-500 mt-2">Loading events...</p>
                    </div>
                ) : events.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No events found for this project.</p>
                        <p className="text-sm text-gray-400 mt-1">Events created by admins will appear here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {events.map((event) => (
                            <div key={event.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all hover:border-blue-300">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
                                    <h3 className="text-lg font-semibold text-gray-800">{event.name}</h3>
                                    {event.status && (
                                        <span className={`px-3 py-1 text-xs rounded-full font-medium ${getStatusColor(event.status)} self-start`}>
                                            {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                                        </span>
                                    )}
                                </div>

                                {event.description && (
                                    <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>
                                )}

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                                    {event.date && (
                                        <div className="flex items-center text-gray-600">
                                            <CalendarIcon className="w-4 h-4 mr-2 text-blue-500" />
                                            <span className="font-medium">{formatDate(event.date)}</span>
                                        </div>
                                    )}
                                    {event.location && (
                                        <div className="text-gray-600">
                                            <span className="font-medium text-gray-800">Location:</span> {event.location}
                                        </div>
                                    )}
                                    {event.capacity && (
                                        <div className="text-gray-600">
                                            <span className="font-medium text-gray-800">Capacity:</span> {event.participants || 0}/{event.capacity}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectDetails;