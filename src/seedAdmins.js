/**
 * Seed admin data
 */
import { adminService } from './services/adminService';

const seedAdmins = async () => {
  try {
    // Check if admins already exist
    const existingAdmins = await adminService.getAllAdmins();
    if (existingAdmins.length > 0) {
      console.log('Admins already exist, skipping seed');
      return existingAdmins;
    }

    const adminData = [
      {
        name: 'Demo Admin',
        email: 'demo@admin.com',
        profilePicture: 'https://i.pravatar.cc/150?img=1',
        role: 'admin',
        createdAt: new Date()
      },
      {
        name: 'Jane Smith',
        email: 'jane@admin.com',
        profilePicture: 'https://i.pravatar.cc/150?img=2',
        role: 'admin',
        createdAt: new Date()
      },
      {
        name: 'John Doe',
        email: 'john@admin.com',
        profilePicture: 'https://i.pravatar.cc/150?img=3',
        role: 'admin',
        createdAt: new Date()
      }
    ];

    console.log('Seeding admin data...');
    const createdAdmins = [];

    for (const admin of adminData) {
      const createdAdmin = await adminService.createAdmin(admin);
      createdAdmins.push(createdAdmin);
    }

    console.log(`Created ${createdAdmins.length} admins`);
    return createdAdmins;

  } catch (error) {
    console.error('Error seeding admin data:', error);
    throw error;
  }
};

export default seedAdmins;