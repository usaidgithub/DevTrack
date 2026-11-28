
export interface Project {
    id: number;
    name: string;
    description: string;
    createdAt: string;
    deadline: string | null;
    userId: string | null;
}

export interface CreateProjectRequest {
    name: string;
    description: string;
    deadline: string | null
}

export interface UpdateProjectRequest {
    name: string;
    description: string;
    deadline:string | null
}
