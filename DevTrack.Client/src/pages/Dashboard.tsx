
import { useEffect, useState } from "react";
import {
    FolderKanban,
    ListTodo,
    Circle,
    Clock,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import { getDashboardSummary } from "../services/dashboardService";
import type { DashboardSummary } from "../types/dashboard";

function Dashboard() {
    const [dashboard, setDashboard] = useState<DashboardSummary | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setIsLoading(true);
                setError("");

                const data = await getDashboardSummary();

                setDashboard(data);
            } catch (err) {
                console.error("Failed to fetch dashboard:", err);
                setError("Unable to load dashboard data. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (isLoading) {
        return (
            <div className="dashboard-state">
                <p>Loading dashboard...</p>
            </div>
        );
    }

    if (error || !dashboard) {
        return (
            <div className="dashboard-state dashboard-error">
                <AlertCircle size={22} />
                <p>{error || "Dashboard data is unavailable."}</p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                >
                    Retry
                </button>
            </div>
        );
    }

    const statistics = [
        {
            title: "Total Projects",
            value: dashboard.totalProjects,
            icon: FolderKanban,
            color: "blue",
        },
        {
            title: "Total Tasks",
            value: dashboard.totalTasks,
            icon: ListTodo,
            color: "purple",
        },
        {
            title: "To Do",
            value: dashboard.todoTasks,
            icon: Circle,
            color: "gray",
        },
        {
            title: "In Progress",
            value: dashboard.inProgressTasks,
            icon: Clock,
            color: "orange",
        },
        {
            title: "Completed",
            value: dashboard.completedTasks,
            icon: CheckCircle2,
            color: "green",
        },
        {
            title: "Overdue",
            value: dashboard.overdueTasks,
            icon: AlertCircle,
            color: "red",
        },
    ];

    return (
        <div className="dashboard-page">
            <div className="dashboard-welcome">
                <div>
                    <h2>Overview</h2>
                    <p>Here's what's happening with your workspace.</p>
                </div>
            </div>

            <div className="statistics-grid">
                {statistics.map((statistic) => {
                    const Icon = statistic.icon;

                    return (
                        <div className="stat-card" key={statistic.title}>
                            <div className="stat-card-top">
                                <span>{statistic.title}</span>

                                <div className={`stat-icon ${statistic.color}`}>
                                    <Icon size={19} />
                                </div>
                            </div>

                            <h3>{statistic.value}</h3>
                        </div>
                    );
                })}
            </div>

            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <h3>Project Progress</h3>
                        <p>Track the progress of your projects.</p>
                    </div>

                    <span className="project-count">
                        {dashboard.projectProgress.length} Projects
                    </span>
                </div>

                {dashboard.projectProgress.length === 0 ? (
                    <div className="empty-state">
                        <FolderKanban size={32} />
                        <h3>No projects yet</h3>
                        <p>
                            Create your first project to start tracking
                            your work.
                        </p>
                    </div>
                ) : (
                    <div className="project-progress-list">
                        {dashboard.projectProgress.map((project) => (
                            <div
                                className="project-progress-card"
                                key={project.projectId}
                            >
                                <div className="project-progress-header">
                                    <div>
                                        <h4>{project.projectName}</h4>

                                        <p>
                                            {project.completedTasks} of{" "}
                                            {project.totalTasks} tasks completed
                                        </p>
                                    </div>

                                    <span className="progress-percentage">
                                        {project.progressPercentage}%
                                    </span>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${project.progressPercentage}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Dashboard;
