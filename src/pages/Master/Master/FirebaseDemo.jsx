import React, { useState, useEffect } from 'react';
import { db } from '../../../firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

function FirebaseDemo() {
  const [adminName, setAdminName] = useState('');
  const [projectName, setProjectName] = useState('');
  const [eventName, setEventName] = useState('');
  const [admins, setAdmins] = useState([]);
  const [projects, setProjects] = useState([]);
  const [events, setEvents] = useState([]);

  // Fetch data
  useEffect(() => {
    fetchAdmins();
    fetchProjects();
    fetchEvents();
  }, []);

  const fetchAdmins = async () => {
    const snapshot = await getDocs(collection(db, 'admins'));
    setAdmins(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };
  const fetchProjects = async () => {
    const snapshot = await getDocs(collection(db, 'projects'));
    setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };
  const fetchEvents = async () => {
    const snapshot = await getDocs(collection(db, 'events'));
    setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  // Add functions
  const handleAddAdmin = async () => {
    if (adminName) {
      await addDoc(collection(db, 'admins'), { name: adminName });
      setAdminName('');
      fetchAdmins();
    }
  };
  const handleAddProject = async () => {
    if (projectName) {
      await addDoc(collection(db, 'projects'), { name: projectName });
      setProjectName('');
      fetchProjects();
    }
  };
  const handleAddEvent = async () => {
    if (eventName) {
      await addDoc(collection(db, 'events'), { name: eventName });
      setEventName('');
      fetchEvents();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Admin</h2>
      <input value={adminName} onChange={e => setAdminName(e.target.value)} placeholder="Admin Name" />
      <button onClick={handleAddAdmin}>Add Admin</button>
      <ul>{admins.map(a => <li key={a.id}>{a.name}</li>)}</ul>

      <h2>Add Project</h2>
      <input value={projectName} onChange={e => setProjectName(e.target.value)} placeholder="Project Name" />
      <button onClick={handleAddProject}>Add Project</button>
      <ul>{projects.map(p => <li key={p.id}>{p.name}</li>)}</ul>

      <h2>Add Event</h2>
      <input value={eventName} onChange={e => setEventName(e.target.value)} placeholder="Event Name" />
      <button onClick={handleAddEvent}>Add Event</button>
      <ul>{events.map(e => <li key={e.id}>{e.name}</li>)}</ul>
    </div>
  );
}

export default FirebaseDemo;
