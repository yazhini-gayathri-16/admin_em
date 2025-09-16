import React, { useState, useEffect } from 'react';
import { PlusIcon } from './Icons';
import { db } from '../../../firebase';
import { collection, getDocs, doc, updateDoc, arrayUnion, arrayRemove, onSnapshot, addDoc } from 'firebase/firestore';

// For table headers
const TableHeader = ({ title }) => (
  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">{title}</th>
);

const ManageAdminList = ({ selectedProject, onBack, isFromNewProject = false }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [admins, setAdmins] = useState([]);
    const [assignedAdmins, setAssignedAdmins] = useState([]);
    const [loadingAdmins, setLoadingAdmins] = useState(true);
    const [loadingAssignments, setLoadingAssignments] = useState(true);
    const [search, setSearch] = useState('');
    const [addingAdmin, setAddingAdmin] = useState(null); // For animation
    const [showCreateAdmin, setShowCreateAdmin] = useState(false);
    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', department: '', phone: '' });
    const [creating, setCreating] = useState(false);

    useEffect(() => {
        const unsub = onSnapshot(collection(db, 'admins'), (snapshot) => {
            setAdmins(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoadingAdmins(false);
        });
        return () => unsub();
    }, []);

    useEffect(() => {
        if (!selectedProject?.id) return;
        setLoadingAssignments(true);
        const unsub = onSnapshot(doc(db, 'projects', selectedProject.id), (docSnap) => {
            if (docSnap.exists()) {
                setAssignedAdmins(docSnap.data().adminIds || []);
            } else {
                setAssignedAdmins([]);
            }
            setLoadingAssignments(false);
        });
        return () => unsub();
    }, [selectedProject]);

    const handleAssignAdmin = async (adminId) => {
        if (!selectedProject?.id) return;
        // Prevent duplicate assignment
        if (assignedAdmins.includes(adminId)) return;

        // Set animation flag
        setAddingAdmin(adminId);

        await updateDoc(doc(db, 'projects', selectedProject.id), {
            adminIds: arrayUnion(adminId)
        });

        setAssignedAdmins(prev => prev.includes(adminId) ? prev : [...prev, adminId]);
        setShowDropdown(false);

        // Clear animation flag after animation completes
        setTimeout(() => {
            setAddingAdmin(null);
        }, 800); // Match with CSS animation duration
    };

    const handleRemoveAdmin = async (adminId) => {
        if (!selectedProject?.id) return;

        await updateDoc(doc(db, 'projects', selectedProject.id), {
            adminIds: arrayRemove(adminId)
        });

        setAssignedAdmins(prev => prev.filter(id => id !== adminId));
    };

    const filteredAdmins = admins.filter(a => a.name?.toLowerCase().includes(search.toLowerCase()) && !assignedAdmins.includes(a.id));

    // Get admin objects for assigned admins
    const assignedAdminObjects = assignedAdmins
        .map(adminId => admins.find(a => a.id === adminId))
        .filter(Boolean); // Filter out any undefined values


    if (loadingAdmins || loadingAssignments) {
        return (
            <div className="bg-white rounded-lg p-6 text-center text-gray-400 py-12">
                Loading admins...
            </div>
        );
    }

    // Show create admin form if no admins exist
    if (admins.length === 0) {
        return (
            <div className="bg-white rounded-lg p-6 flex flex-col items-center justify-center min-h-[300px]">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No admins available</h2>
                <p className="text-gray-500 mb-6">You need to create an admin before assigning.</p>
                {!showCreateAdmin ? (
                    <button
                        onClick={() => setShowCreateAdmin(true)}
                        className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors mb-2"
                    >
                        Create Admin
                    </button>
                ) : (
                    <form
                        className="w-full max-w-md bg-sky-50 p-6 rounded-xl shadow flex flex-col gap-4"
                        onSubmit={async (e) => {
                            e.preventDefault();
                            if (!newAdmin.name.trim()) return alert('Name is required');
                            setCreating(true);
                            try {
                                await addDoc(collection(db, 'admins'), {
                                    ...newAdmin,
                                    createdAt: new Date()
                                });
                                setShowCreateAdmin(false);
                                setNewAdmin({ name: '', email: '', department: '', phone: '' });
                            } catch (err) {
                                alert('Failed to create admin');
                            } finally {
                                setCreating(false);
                            }
                        }}
                    >
                        <input
                            className="border rounded px-3 py-2"
                            placeholder="Name"
                            value={newAdmin.name}
                            onChange={e => setNewAdmin({ ...newAdmin, name: e.target.value })}
                            required
                        />
                        <input
                            className="border rounded px-3 py-2"
                            placeholder="Email"
                            type="email"
                            value={newAdmin.email}
                            onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })}
                        />
                        <input
                            className="border rounded px-3 py-2"
                            placeholder="Department"
                            value={newAdmin.department}
                            onChange={e => setNewAdmin({ ...newAdmin, department: e.target.value })}
                        />
                        <input
                            className="border rounded px-3 py-2"
                            placeholder="Phone"
                            value={newAdmin.phone}
                            onChange={e => setNewAdmin({ ...newAdmin, phone: e.target.value })}
                        />
                        <div className="flex gap-2 justify-end">
                            <button
                                type="button"
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                                onClick={() => setShowCreateAdmin(false)}
                                disabled={creating}
                            >Cancel</button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                disabled={creating}
                            >{creating ? 'Creating...' : 'Create'}</button>
                        </div>
                    </form>
                )}
                <button
                    onClick={onBack}
                    className="mt-6 px-5 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >Back</button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800">Manage admins</h2>
            <p className="text-gray-500 mt-1 mb-6">List of admins{selectedProject ? ` for: ${selectedProject.name}` : ''}</p>

            {/* If no admins assigned, show prominent Assign Admins button */}
            {assignedAdminObjects.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                    <button
                        onClick={() => setShowDropdown(true)}
                        className="bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center hover:bg-slate-600 transition-colors duration-200 text-lg shadow-md mb-4"
                    >
                        <PlusIcon className="w-5 h-5 mr-2" /> Assign admins
                    </button>
                    <span className="text-gray-400">No admins assigned yet. Click above to assign admins to this project.</span>
                </div>
            ) : (
                <div className="mb-6 flex justify-between items-center">
                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="bg-slate-700 text-white font-medium py-2 px-4 rounded-lg flex items-center hover:bg-slate-600 transition-colors duration-200"
                    >
                        <PlusIcon className="w-4 h-4 mr-2" /> Add admin
                    </button>
                </div>
            )}

            {/* Admin selection UI (dropdown) */}
            <div className="relative z-30">
                {showDropdown && (
                    <>
                        <div
                            className="fixed inset-0 z-10 bg-black bg-opacity-10"
                            onClick={() => setShowDropdown(false)}
                        ></div>
                        <div
                            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-[420px] bg-white rounded-xl shadow-2xl border border-gray-100 z-20 transform origin-bottom transition-all duration-200 ease-out"
                            style={{ animation: "scaleIn 0.2s ease-out forwards" }}
                        >
                            <div className="p-4 border-b border-gray-100">
                                <input
                                    type="text"
                                    placeholder="Search admins..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    autoFocus
                                />
                            </div>
                            <div className="max-h-[320px] overflow-y-auto p-2">
                                {filteredAdmins.length === 0 &&
                                    <div className="text-gray-400 p-4 text-center">No admins found</div>
                                }
                                {filteredAdmins.map(admin => (
                                    <div
                                        key={admin.id}
                                        className="flex items-center justify-between p-4 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors duration-200 mb-2 border border-gray-100 shadow-sm"
                                    >
                                        <div className="flex items-center">
                                            <img
                                                src={admin.photoURL || 'https://i.pravatar.cc/150?img=1'}
                                                alt={admin.name}
                                                className="w-10 h-10 rounded-full mr-3 object-cover border border-gray-200"
                                            />
                                            <div>
                                                <p className="font-medium text-gray-800">{admin.name}</p>
                                                <p className="text-xs text-gray-500">{admin.department || 'Computer science engineering department'}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleAssignAdmin(admin.id)}
                                            className="bg-slate-700 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-slate-800 transition-colors"
                                            title="Assign admin"
                                        >
                                            <PlusIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Admin Table with styling similar to the screenshot */}
            {assignedAdminObjects.length > 0 && (
                <div className="bg-sky-50 rounded-xl overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-sky-100/50">
                            <tr>
                                <TableHeader title="S.no" />
                                <TableHeader title="Admin" />
                                <TableHeader title="Department" />
                                <th className="px-4 py-3"></th>
                                <th className="px-4 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {assignedAdminObjects.map((admin, index) => (
                                <tr
                                    key={admin.id}
                                    className={`border-b border-sky-100/50 bg-white ${admin.id === addingAdmin ? 'animate-slideIn' : ''}`}
                                >
                                    <td className="px-4 py-4 text-gray-600">{index + 1}.</td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center">
                                            <img
                                                src={admin.photoURL || 'https://i.pravatar.cc/150?img=1'}
                                                alt={admin.name}
                                                className="w-8 h-8 rounded-full mr-3 object-cover"
                                            />
                                            <span className="font-medium text-gray-800">{admin.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-600">{admin.department || 'CSE'}</td>
                                    <td className="px-4 py-3">
                                        <button className="px-4 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                                            Analyze
                                        </button>
                                    </td>
                                    <td className="px-4 py-3">
                                        <button
                                            onClick={() => handleRemoveAdmin(admin.id)}
                                            className="text-gray-400 hover:text-red-500"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Bottom buttons - only show when not in NewProject wizard */}
            {!isFromNewProject && (
                <div className="mt-8 flex justify-end space-x-3">
                    <button
                        onClick={onBack}
                        className="px-5 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        Back
                    </button>
                </div>
            )}

            {/* Add the required CSS animations */}
            <style jsx>{`
                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.95) translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                @keyframes slideIn {
                    0% {
                        opacity: 0;
                        transform: translateX(-20px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                .animate-slideIn {
                    animation: slideIn 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default ManageAdminList;
