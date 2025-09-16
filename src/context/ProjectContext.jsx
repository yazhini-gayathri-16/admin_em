/**
 * Project Context Provider
 *
 * Provides project data and methods to components throughout the app.
 * Uses Context API to avoid prop drilling and centralize project state management.
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { projectService } from '../services/projectService';
import { adminService } from '../services/adminService';

// Create context
const ProjectContext = createContext();

/**
 * ProjectProvider component that wraps the app and provides project state
 * @param {Object} props - Component props
 * @returns {React.ReactElement} Provider component
 */
export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeProjectId, setActiveProjectId] = useState(null);

  // Get active project object from ID
  const activeProject = projects.find(project => project.id === activeProjectId);

  // Fetch all projects and admins on component mount
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [projectsData, adminsData] = await Promise.all([
          projectService.getAllProjects(),
          adminService.getAllAdmins()
        ]);

        setProjects(projectsData);
        setAdmins(adminsData);

        // Set first project as active if there is one and no active project
        if (projectsData.length > 0 && !activeProjectId) {
          setActiveProjectId(projectsData[0].id);
        }

        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load projects and admins');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Create a new project
  const createProject = async (projectData) => {
    try {
      const newProject = await projectService.createProject(projectData);
      setProjects(prevProjects => [...prevProjects, newProject]);
      return newProject;
    } catch (err) {
      setError('Failed to create project');
      throw err;
    }
  };

  // Update an existing project
  const updateProject = async (id, projectData) => {
    try {
      const updatedProject = await projectService.updateProject(id, projectData);
      setProjects(prevProjects =>
        prevProjects.map(project =>
          project.id === id ? { ...project, ...projectData } : project
        )
      );
      return updatedProject;
    } catch (err) {
      setError('Failed to update project');
      throw err;
    }
  };

  // Delete a project
  const deleteProject = async (id) => {
    try {
      await projectService.deleteProject(id);
      setProjects(prevProjects =>
        prevProjects.filter(project => project.id !== id)
      );
      // If deleted project was active, set first project as active or null
      if (activeProjectId === id) {
        const remainingProjects = projects.filter(project => project.id !== id);
        setActiveProjectId(remainingProjects.length > 0 ? remainingProjects[0].id : null);
      }
    } catch (err) {
      setError('Failed to delete project');
      throw err;
    }
  };

  // Assign an admin to a project
  const assignAdmin = async (projectId, adminId) => {
    try {
      const updatedProject = await projectService.assignAdminToProject(projectId, adminId);
      setProjects(prevProjects =>
        prevProjects.map(project =>
          project.id === projectId ? updatedProject : project
        )
      );
      return updatedProject;
    } catch (err) {
      setError('Failed to assign admin to project');
      throw err;
    }
  };

  const value = {
    projects,
    admins,
    loading,
    error,
    activeProject,
    activeProjectId,
    setActiveProjectId,
    createProject,
    updateProject,
    deleteProject,
    assignAdmin,
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};

/**
 * Hook to access the project context
 * @returns {Object} Project context value
 */
export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};