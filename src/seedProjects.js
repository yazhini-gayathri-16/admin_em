/**
 * Seed project data for testing
 */
import { projectService } from './services/projectService';
import { eventService } from './services/eventService';

const seedProjects = async () => {
  try {
    // Check if projects already exist
    const existingProjects = await projectService.getAllProjects();
    if (existingProjects.length > 0) {
      console.log('Projects already exist, skipping seed');
      return existingProjects;
    }

    const projectsData = [
      {
        title: 'IEEE Xtreme 18.0',
        name: 'IEEE Xtreme 18.0',
        description: 'IEEE Xtreme is a global, annual, virtual 24-hour programming competition hosted by the Institute of Electrical and Electronics Engineers (IEEE) for its student members. Teams of up to three undergraduate and/or graduate student members compete to solve a set of programming challenges.',
        startDate: '2024-10-20',
        endDate: '2024-10-21',
        keywords: ['Programming', 'Competition', 'IEEE', 'Students'],
        adminIds: ['demo-admin-1'],
        status: 'upcoming',
        createdAt: new Date()
      },
      {
        title: 'Techno Symposium 2025',
        name: 'Techno Symposium 2025',
        description: 'A comprehensive technology symposium featuring cutting-edge research presentations, workshops, and networking opportunities for students and professionals in the tech industry.',
        startDate: '2025-02-15',
        endDate: '2025-02-17',
        keywords: ['Technology', 'Symposium', 'Research', 'Workshops'],
        adminIds: ['demo-admin-1'],
        status: 'planning',
        createdAt: new Date()
      },
      {
        title: 'NCC Students Camp',
        name: 'NCC Students Camp',
        description: 'National Cadet Corps training camp designed to develop leadership skills, discipline, and patriotism among students through various outdoor activities and training sessions.',
        startDate: '2024-12-10',
        endDate: '2024-12-20',
        keywords: ['NCC', 'Training', 'Leadership', 'Students'],
        adminIds: [],
        status: 'planning',
        createdAt: new Date()
      }
    ];

    console.log('Seeding project data...');
    const createdProjects = [];

    for (const project of projectsData) {
      const createdProject = await projectService.createProject(project);
      createdProjects.push(createdProject);
    }

    // Seed some events for the first project
    const eventsData = [
      {
        name: 'Registration Opens',
        description: 'Online registration for IEEE Xtreme 18.0 opens',
        date: '2024-10-01',
        location: 'Online',
        projectId: createdProjects[0].id,
        status: 'completed',
        capacity: 1000,
        participants: 856
      },
      {
        name: 'Practice Session',
        description: 'Practice session for participants to familiarize with the platform',
        date: '2024-10-15',
        location: 'Lab 1, Computer Science Building',
        projectId: createdProjects[0].id,
        status: 'upcoming',
        capacity: 100,
        participants: 78
      },
      {
        name: 'Main Competition',
        description: '24-hour programming competition',
        date: '2024-10-20',
        location: 'Multiple Locations',
        projectId: createdProjects[0].id,
        status: 'upcoming',
        capacity: 500,
        participants: 234
      }
    ];

    console.log('Seeding event data...');
    for (const event of eventsData) {
      await eventService.createEvent(event);
    }

    console.log(`Created ${createdProjects.length} projects and ${eventsData.length} events`);
    return createdProjects;

  } catch (error) {
    console.error('Error seeding project data:', error);
    throw error;
  }
};

export default seedProjects;