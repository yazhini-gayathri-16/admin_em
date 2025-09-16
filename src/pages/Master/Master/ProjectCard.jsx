import React from 'react';

// Calendar icon
const CalendarIcon = () => (
  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ProjectCard = ({ project, admin, status, onClick }) => {
  // Format date if it exists
  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (e) {
      return dateString;
    }
  };

  // Check if events are within 2 weeks
  const getUpcomingEventsCount = () => {
    if (!project.events || project.events.length === 0) return 0;

    const twoWeeksFromNow = new Date();
    twoWeeksFromNow.setDate(twoWeeksFromNow.getDate() + 14);

    const upcomingEvents = project.events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate <= twoWeeksFromNow && eventDate >= new Date();
    });

    return upcomingEvents.length;
  };

  const upcomingEventsCount = getUpcomingEventsCount();

  // Default values if admin data is missing
  const adminPhoto = admin?.photoURL || admin?.profilePicture || 'https://i.pravatar.cc/150?img=1';
  const adminName = admin?.name || 'Unassigned';

  // Use start date for due date if end date is not available
  const dueDate = project.endDate || project.startDate;

  return (
    <div
      className="bg-form rounded-2xl sm:rounded-3xl shadow-md p-4 sm:p-5 w-full cursor-pointer hover:shadow-lg transition-all duration-300 border-2 border-secondary"
      onClick={onClick}
    >
      {/* Project title and admin photo */}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base sm:text-lg font-bold text-primary truncate pr-2">{project.title || project.name}</h3>
        <img
          src={adminPhoto}
          alt={`${adminName} avatar`}
          className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-yellow-400 flex-shrink-0"
        />
      </div>

      {/* Keywords */}
      {project.keywords && project.keywords.length > 0 && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-2">
            {project.keywords.map((keyword, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming events count */}
      {upcomingEventsCount > 0 && (
        <div className="mb-3">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{upcomingEventsCount}</span> upcoming event{upcomingEventsCount > 1 ? 's' : ''} within 2 weeks
          </div>
        </div>
      )}

      {/* Footer with due date */}
      <div className="border-t border-secondary/20 pt-3 mt-auto">
        <div className="flex justify-end items-center">
          <div className="flex items-center text-sm text-secondary">
            <CalendarIcon className="mr-1" />
            <span className="text-xs sm:text-sm">Due: {dueDate ? formatDate(dueDate) : 'Not set'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
