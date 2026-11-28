
import api from "./api";

import type {
    Task,
    CreateTaskRequest,
    UpdateTaskRequest,
    TaskQueryParameters,
    TaskWithProject,
    PagedResult,
} from "../types/task";

// Get tasks belonging to a particular project
export const getProjectTasks = async (
    projectId: number,
    parameters: TaskQueryParameters = {}
): Promise<PagedResult<Task>> => {
    const response = await api.get<PagedResult<Task>>(
        `/projects/${projectId}/tasks`,
        {
            params: parameters,
        }
    );

    return response.data;
};

// Create a task inside a project
export const createTask = async (
    projectId: number,
    taskData: CreateTaskRequest
): Promise<Task> => {
    const response = await api.post<Task>(
        `/projects/${projectId}/tasks`,
        taskData
    );

    return response.data;
};

// Update an existing task
export const updateTask = async (
    taskId: number,
    taskData: UpdateTaskRequest
): Promise<Task> => {
    const response = await api.put<Task>(
        `/tasks/${taskId}`,
        taskData
    );

    return response.data;
};

// Delete a task
export const deleteTask = async (
    taskId: number
): Promise<void> => {
    await api.delete(`/tasks/${taskId}`);
};

// Get a specific task
export const getTaskById = async (
    taskId: number
): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${taskId}`);

    return response.data;
};
//Get all tasks for user
export const getAllTasks = async (
    parameters: TaskQueryParameters = {}
): Promise<PagedResult<TaskWithProject>> => {
    const response = await api.get<PagedResult<TaskWithProject>>(
        "/tasks",
        { params: parameters }
    );

    return response.data;
};
