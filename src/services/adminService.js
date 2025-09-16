/**
 * Admin Service
 * Contains methods for working with admins in Firebase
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

const ADMINS_COLLECTION = 'admins';

export const adminService = {
  /**
   * Get all admins
   * @returns {Promise<Array>} Array of admin objects with IDs
   */
  getAllAdmins: async () => {
    try {
      const snapshot = await getDocs(collection(db, ADMINS_COLLECTION));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching admins:', error);
      throw error;
    }
  },

  /**
   * Get an admin by ID
   * @param {string} id - Admin ID
   * @returns {Promise<Object>} Admin object with ID
   */
  getAdminById: async (id) => {
    try {
      const docRef = doc(db, ADMINS_COLLECTION, id);
      const snapshot = await getDoc(docRef);

      if (!snapshot.exists()) {
        throw new Error(`Admin with ID ${id} not found`);
      }

      return { id: snapshot.id, ...snapshot.data() };
    } catch (error) {
      console.error(`Error fetching admin with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Create a new admin
   * @param {Object} adminData - Admin data
   * @returns {Promise<Object>} Created admin with ID
   */
  createAdmin: async (adminData) => {
    try {
      const docRef = await addDoc(collection(db, ADMINS_COLLECTION), adminData);
      return { id: docRef.id, ...adminData };
    } catch (error) {
      console.error('Error creating admin:', error);
      throw error;
    }
  },

  /**
   * Update an admin
   * @param {string} id - Admin ID
   * @param {Object} adminData - Admin data to update
   * @returns {Promise<Object>} Updated admin
   */
  updateAdmin: async (id, adminData) => {
    try {
      const docRef = doc(db, ADMINS_COLLECTION, id);
      await updateDoc(docRef, adminData);
      return { id, ...adminData };
    } catch (error) {
      console.error(`Error updating admin with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Delete an admin
   * @param {string} id - Admin ID
   * @returns {Promise<void>}
   */
  deleteAdmin: async (id) => {
    try {
      const docRef = doc(db, ADMINS_COLLECTION, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error deleting admin with ID ${id}:`, error);
      throw error;
    }
  }
};