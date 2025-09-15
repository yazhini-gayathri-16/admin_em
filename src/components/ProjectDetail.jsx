import { useState } from "react";
import { Plus, Filter, ChevronDown, ArrowLeft } from "lucide-react";
import NewEventForm from "./NewEventForm";

export default function ProjectDetail({ project, onBack }) {
    const [filterOpen, setFilterOpen] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [showNewEventForm, setShowNewEventForm] = useState(false);
    const [events, setEvents] = useState([
        { id: 1, name: "IEEE Yesist'25", status: "Ongoing" },
        { id: 2, name: "Techdivathon", status: "Draft" },
        { id: 3, name: "Semiconductors webinar", status: "Completed" }
    ]);

    const projectDescriptions = {
        "IEEE 24 hrs hackathon": "IEEE Xtreme is a global, annual, virtual 24-hour programming competition hosted by the Institute of Electrical and Electronics Engineers (IEEE) for its student members. Teams of up to three undergraduate and/or graduate student members compete to solve a set of programming challenges, with solutions submitted online to an IEEE-proctored platform.",
        "Techno symposium 2025": "A comprehensive technology symposium featuring cutting-edge research presentations, workshops, and networking opportunities for students and professionals in the tech industry.",
        "NCC students camp": "National Cadet Corps training camp designed to develop leadership skills, discipline, and patriotism among students through various outdoor activities and training sessions."
    };

    const handleAddEvent = () => {
        setShowNewEventForm(true);
    };

    const handleBackToProject = () => {
        setShowNewEventForm(false);
    };

    const handleSaveEvent = (formData) => {
        const newEvent = {
            id: Date.now(),
            name: formData.title,
            status: formData.isDraft ? "Draft" : "Ongoing"
        };
        setEvents([...events, newEvent]);
        setShowNewEventForm(false);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Ongoing":
                return "bg-purple-200 text-purple-800";
            case "Draft":
                return "bg-red-200 text-red-800";
            case "Completed":
                return "bg-green-200 text-green-800";
            default:
                return "bg-[var(--color-secondary)] text-[var(--color-text-secondary)]";
        }
    };

    const filters = ["All", "Ongoing", "Draft", "Completed"];

    const filteredEvents = selectedFilter === "All"
        ? events
        : events.filter(event => event.status === selectedFilter);

    if (showNewEventForm) {
        return (
            <NewEventForm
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
                        {projectDescriptions[project.name] || "Project description will be added soon."}
                    </p>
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

                <div className="space-y-3">
                    {filteredEvents.map((event) => (
                        <div key={event.id} className="bg-[var(--color-secondary)] p-4 rounded-lg hover:bg-[var(--color-accent)] transition-colors cursor-pointer flex justify-between items-center">
                            <p className="text-gray-700 font-medium">{event.name}</p>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                                {event.status}
                            </span>
                        </div>
                    ))}
                </div>

                {filteredEvents.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No events found for the selected filter.
                    </div>
                )}
            </div>
        </div>
    );
}
