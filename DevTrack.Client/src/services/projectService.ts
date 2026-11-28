
import api from "./api";

import type {
    Project,
    CreateProjectRequest,
    UpdateProjectRequest,
} from "../types/project";

// Get all projects belonging to the logged-in user
export const getProjects = async (): Promise<Project[]> => {
    const response = await api.get<Project[]>("/projects");

    return response.data;
};

// Get a single project by its ID
export const getProjectById = async (id: number): Promise<Project> => {
    const response = await api.get<Project>(`/projects/${id}`);

    return response.data;
};

// Create a new project
export const createProject = async (
    projectData: CreateProjectRequest
): Promise<Project> => {
    const response = await api.post<Project>("/projects", projectData);

    return response.data;
};

// Update an existing project
export const updateProject = async (
    id: number,
    projectData: UpdateProjectRequest
): Promise<Project> => {
    const response = await api.put<Project>(
        `/projects/${id}`,
        projectData
    );

    return response.data;
};

// Delete a project
export const deleteProject = async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`);
};

