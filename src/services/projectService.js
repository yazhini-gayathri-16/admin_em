/**
 * Firebase Services
 *
 * This file contains all Firebase-related service functions for projects.
 * It abstracts database operations to provide a clean API for components.
 */
import { db } from '../firebase';
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where
} from 'firebase/firestore';

// Collection references
const PROJECTS_COLLECTION = 'projects';
const ADMINS_COLLECTION = 'admins';
const EVENTS_COLLECTION = 'events';

/**
 * Project Service
 * Contains methods for working with projects in Firebase
 */
export const projectService = {
  /**
   * Get all projects
   * @returns {Promise<Array>} Array of project objects with IDs
   */
  getAllProjects: async () => {
    try {
      const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  },

  /**
   * Get a project by ID
   * @param {string} id - Project ID
   * @returns {Promise<Object>} Project object with ID
   */
  getProjectById: async (id) => {
    try {
      const docRef = doc(db, PROJECTS_COLLECTION, id);
      const snapshot = await getDoc(docRef);

      if (!snapshot.exists()) {
        throw new Error(`Project with ID ${id} not found`);
      }

      return { id: snapshot.id, ...snapshot.data() };
    } catch (error) {
      console.error(`Error fetching project with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Create a new project
   * @param {Object} projectData - Project data
   * @returns {Promise<Object>} Created project with ID
   */
  createProject: async (projectData) => {
    try {
      const docRef = await addDoc(collection(db, PROJECTS_COLLECTION), projectData);
      return { id: docRef.id, ...projectData };
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  },

  /**
   * Update a project
   * @param {string} id - Project ID
   * @param {Object} projectData - Project data to update
   * @returns {Promise<Object>} Updated project
   */
  updateProject: async (id, projectData) => {
    try {
      const docRef = doc(db, PROJECTS_COLLECTION, id);
      await updateDoc(docRef, projectData);
      return { id, ...projectData };
    } catch (error) {
      console.error(`Error updating project with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Delete a project
   * @param {string} id - Project ID
   * @returns {Promise<void>}
   */
  deleteProject: async (id) => {
    try {
      const docRef = doc(db, PROJECTS_COLLECTION, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error deleting project with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Assign admin to a project
   * @param {string} projectId - Project ID
   * @param {string} adminId - Admin ID
   * @returns {Promise<Object>} Updated project
   */
  assignAdminToProject: async (projectId, adminId) => {
    try {
      const projectRef = doc(db, PROJECTS_COLLECTION, projectId);
      const projectDoc = await getDoc(projectRef);

      if (!projectDoc.exists()) {
        throw new Error(`Project with ID ${projectId} not found`);
      }

      const projectData = projectDoc.data();
      const adminIds = projectData.adminIds || [];

      // Don't add duplicate admin IDs
      if (!adminIds.includes(adminId)) {
        adminIds.push(adminId);
      }

      await updateDoc(projectRef, { adminIds });
      return { id: projectId, ...projectData, adminIds };
    } catch (error) {
      console.error(`Error assigning admin to project:`, error);
      throw error;
    }
  },

  /**
   * Get projects assigned to an admin
   * @param {string} adminId - Admin ID
   * @returns {Promise<Array>} Array of projects assigned to the admin
   */
  getProjectsByAdminId: async (adminId) => {
    try {
      const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
      const allProjects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      // Filter projects where this admin is assigned
      return allProjects.filter(project => project.adminIds?.includes(adminId));
    } catch (error) {
      console.error('Error fetching projects by admin ID:', error);
      throw error;
    }
  }
};