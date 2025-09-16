/**
 * Date utility functions
 */

/**
 * Format date string for display
 * @param {string|Date} dateString - Date string or Date object
 * @param {string} format - Format type ('short', 'long', 'dateOnly')
 * @returns {string} Formatted date string
 */
export const formatDate = (dateString, format = 'dateOnly') => {
  if (!dateString) return 'Not set';

  try {
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      return dateString;
    }

    const options = {
      short: {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      },
      dateOnly: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }
    };

    return date.toLocaleDateString('en-US', options[format] || options.dateOnly);
  } catch (e) {
    return dateString;
  }
};

/**
 * Check if a date is within the next N days
 * @param {string|Date} dateString - Date to check
 * @param {number} days - Number of days ahead to check
 * @returns {boolean} True if date is within the specified days
 */
export const isDateWithinDays = (dateString, days) => {
  if (!dateString) return false;

  try {
    const targetDate = new Date(dateString);
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + days);

    return targetDate >= today && targetDate <= futureDate;
  } catch (e) {
    return false;
  }
};

/**
 * Get relative time from now (e.g., "2 days ago", "in 3 days")
 * @param {string|Date} dateString - Date to compare
 * @returns {string} Relative time string
 */
export const getRelativeTime = (dateString) => {
  if (!dateString) return 'Unknown';

  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = date.getTime() - now.getTime();
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Tomorrow';
    if (diffInDays === -1) return 'Yesterday';
    if (diffInDays > 1) return `In ${diffInDays} days`;
    if (diffInDays < -1) return `${Math.abs(diffInDays)} days ago`;

    return formatDate(dateString);
  } catch (e) {
    return 'Invalid date';
  }
};