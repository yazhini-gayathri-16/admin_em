/**
 * Event Service
 * Contains methods for working with events in Firebase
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

const EVENTS_COLLECTION = 'events';

export const eventService = {
  /**
   * Get all events
   * @returns {Promise<Array>} Array of event objects with IDs
   */
  getAllEvents: async () => {
    try {
      const snapshot = await getDocs(collection(db, EVENTS_COLLECTION));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  },

  /**
   * Get events by project ID
   * @param {string} projectId - Project ID
   * @returns {Promise<Array>} Array of events for the project
   */
  getEventsByProjectId: async (projectId) => {
    try {
      const eventsQuery = query(
        collection(db, EVENTS_COLLECTION),
        where('projectId', '==', projectId)
      );
      const snapshot = await getDocs(eventsQuery);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching events by project ID:', error);
      throw error;
    }
  },

  /**
   * Get an event by ID
   * @param {string} id - Event ID
   * @returns {Promise<Object>} Event object with ID
   */
  getEventById: async (id) => {
    try {
      const docRef = doc(db, EVENTS_COLLECTION, id);
      const snapshot = await getDoc(docRef);

      if (!snapshot.exists()) {
        throw new Error(`Event with ID ${id} not found`);
      }

      return { id: snapshot.id, ...snapshot.data() };
    } catch (error) {
      console.error(`Error fetching event with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Create a new event
   * @param {Object} eventData - Event data (should include projectId)
   * @returns {Promise<Object>} Created event with ID
   */
  createEvent: async (eventData) => {
    try {
      const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
        ...eventData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return { id: docRef.id, ...eventData };
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  },

  /**
   * Update an event
   * @param {string} id - Event ID
   * @param {Object} eventData - Event data to update
   * @returns {Promise<Object>} Updated event
   */
  updateEvent: async (id, eventData) => {
    try {
      const docRef = doc(db, EVENTS_COLLECTION, id);
      await updateDoc(docRef, {
        ...eventData,
        updatedAt: new Date()
      });
      return { id, ...eventData };
    } catch (error) {
      console.error(`Error updating event with ID ${id}:`, error);
      throw error;
    }
  },

  /**
   * Delete an event
   * @param {string} id - Event ID
   * @returns {Promise<void>}
   */
  deleteEvent: async (id) => {
    try {
      const docRef = doc(db, EVENTS_COLLECTION, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error deleting event with ID ${id}:`, error);
      throw error;
    }
  }
};