
export interface Task {
    id: number;
    title: string;
    description: string;
    status: "Todo" | "In Progress" | "Completed";
    priority: "Low" | "Medium" | "High";
    dueDate: string | null;
    createdAt: string;
    projectId: number;
}

export interface CreateTaskRequest {
    title: string;
    description: string;
    status: "Todo" | "In Progress" | "Completed";
    priority: "Low" | "Medium" | "High";
    dueDate: string | null;
}

export interface UpdateTaskRequest extends CreateTaskRequest {}

export interface TaskQueryParameters {
    search?: string;
    status?: string;
    priority?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: string;
}

export interface PagedResult<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
}

export interface TaskWithProject extends Task {
    projectName: string;
}
