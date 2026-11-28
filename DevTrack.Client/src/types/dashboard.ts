
export interface ProjectProgress {
    projectId: number;
    projectName: string;
    totalTasks: number;
    completedTasks: number;
    progressPercentage: number;
}

export interface DashboardSummary {
    totalProjects: number;
    totalTasks: number;
    todoTasks: number;
    inProgressTasks: number;
    completedTasks: number;
    overdueTasks: number;
    projectProgress: ProjectProgress[];
}
