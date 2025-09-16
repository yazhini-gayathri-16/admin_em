import { useState, useEffect } from "react";
import { Plus, Filter, ChevronDown, ArrowLeft } from "lucide-react";
import SimpleEventForm from "./SimpleEventForm";
import { eventService } from "../services/eventService";
import { formatDate } from "../utils/dateUtils";

export default function ProjectDetail({ project, onBack }) {
    const [filterOpen, setFilterOpen] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [showNewEventForm, setShowNewEventForm] = useState(false);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch events for this project
    useEffect(() => {
        const fetchEvents = async () => {
            if (!project.id) return;

            try {
                setLoading(true);
                const projectEvents = await eventService.getEventsByProjectId(project.id);
                setEvents(projectEvents);
            } catch (err) {
                console.error('Error fetching events:', err);
                setError('Failed to load events');
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, [project.id]);

    const handleAddEvent = () => {
        setShowNewEventForm(true);
    };

    const handleBackToProject = () => {
        setShowNewEventForm(false);
    };

    const handleSaveEvent = async (formData) => {
        try {
            const eventData = {
                name: formData.title,
                description: formData.description,
                date: formData.date,
                location: formData.location,
                capacity: formData.capacity,
                projectId: project.id,
                status: formData.isDraft ? "draft" : "upcoming",
                participants: 0
            };

            const newEvent = await eventService.createEvent(eventData);
            setEvents([...events, newEvent]);
            setShowNewEventForm(false);
        } catch (err) {
            console.error('Error creating event:', err);
            alert('Failed to create event. Please try again.');
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case "ongoing":
                return "bg-purple-200 text-purple-800";
            case "draft":
                return "bg-red-200 text-red-800";
            case "completed":
                return "bg-green-200 text-green-800";
            case "upcoming":
                return "bg-blue-200 text-blue-800";
            case "cancelled":
                return "bg-gray-200 text-gray-800";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const filters = ["All", "Upcoming", "Ongoing", "Draft", "Completed", "Cancelled"];

    const filteredEvents = selectedFilter === "All"
        ? events
        : events.filter(event => event.status === selectedFilter);

    if (showNewEventForm) {
        return (
            <SimpleEventForm
                onBack={handleBackToProject}
                onSave={handleSaveEvent}
            />
        );
    }

    return (
        <div className="p-6">
            <div className="mb-6 flex items-center space-x-4">
                <button
                    onClick={onBack}
                    className="p-2 bg-[var(--color-button-primary)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-button-secondary)] transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                </button>
                <h1 className="text-2xl font-semibold text-gray-800">{project.name}</h1>
            </div>

            {/* Project description section */}
            <div className="mb-8">
                <h2 className="text-lg font-medium text-gray-700 mb-4">Project description</h2>
                <div className="bg-[var(--color-secondary)] p-6 rounded-lg">
                    <p className="text-gray-700 leading-relaxed">
                        {project.description || "Project description will be added soon."}
                    </p>

                    {/* Project details */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            {project.startDate && (
                                <div>
                                    <span className="font-medium text-gray-600">Start Date:</span>
                                    <span className="ml-2 text-gray-800">{formatDate(project.startDate, 'long')}</span>
                                </div>
                            )}
                            {project.endDate && (
                                <div>
                                    <span className="font-medium text-gray-600">End Date:</span>
                                    <span className="ml-2 text-gray-800">{formatDate(project.endDate, 'long')}</span>
                                </div>
                            )}
                            {project.keywords && project.keywords.length > 0 && (
                                <div className="sm:col-span-2">
                                    <span className="font-medium text-gray-600">Keywords:</span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {project.keywords.map((keyword, index) => (
                                            <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                                {keyword}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* List of events section */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-medium text-gray-700">List of events</h2>
                    <div className="flex items-center space-x-3">
                        {/* Filter dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setFilterOpen(!filterOpen)}
                                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <Filter className="h-4 w-4 text-[var(--color-text-secondary)]" />
                                <span className="text-gray-700">Filter</span>
                                <ChevronDown className="h-4 w-4 text-[var(--color-text-secondary)]" />
                            </button>

                            {filterOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                    {filters.map((filter) => (
                                        <button
                                            key={filter}
                                            onClick={() => {
                                                setSelectedFilter(filter);
                                                setFilterOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${selectedFilter === filter ? 'bg-gray-100 font-medium' : ''
                                                }`}
                                        >
                                            {filter}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Add event button */}
                        <button
                            onClick={handleAddEvent}
                            className="flex items-center space-x-2 px-4 py-2 bg-[var(--color-button-primary)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-button-secondary)] transition-colors"
                        >
                            <Plus className="h-4 w-4" />
                            <span className="font-medium">Add event</span>
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                        <p className="text-gray-500 mt-2">Loading events...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200 text-center">
                        <p className="text-red-600">{error}</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredEvents.map((event) => (
                            <div key={event.id} className="bg-[var(--color-secondary)] p-4 rounded-lg hover:bg-[var(--color-accent)] transition-colors cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <p className="text-gray-700 font-medium text-lg">{event.name}</p>
                                        {event.description && (
                                            <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                                        )}
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)} ml-4`}>
                                        {event.status ? event.status.charAt(0).toUpperCase() + event.status.slice(1) : 'Unknown'}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                    {event.date && (
                                        <span>
                                            <span className="font-medium">Date:</span> {formatDate(event.date, 'short')}
                                        </span>
                                    )}
                                    {event.location && (
                                        <span>
                                            <span className="font-medium">Location:</span> {event.location}
                                        </span>
                                    )}
                                    {event.capacity && (
                                        <span>
                                            <span className="font-medium">Capacity:</span> {event.participants || 0}/{event.capacity}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {filteredEvents.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No events found for the selected filter.
                    </div>
                )}
            </div>
        </div>
    );
}
