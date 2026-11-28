import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FolderKanban, CalendarDays } from "lucide-react";

import { getAllTasks, updateTask } from "../services/taskService";

import type { TaskWithProject, Task } from "../types/task";

const columns: Task["status"][] = [
    "Todo",
    "In Progress",
    "Completed",
];

function KanbanBoard() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState<TaskWithProject[]>([]);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [priority, setPriority] = useState("");

    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const requestIdRef = useRef(0);

    // Debounce search input so typing doesn't spam API requests
    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedSearch(search);
        }, 250);

        return () => window.clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        const currentRequestId = ++requestIdRef.current;

        const fetchTasks = async () => {
            try {
                setIsLoading(true);
                setError("");
                setPage(1);

                const response = await getAllTasks({
                    search: debouncedSearch,
                    priority,
                    page: 1,
                    pageSize: 50,
                    sortBy: "createdAt",
                    sortOrder: "desc",
                });

                // Ignore stale responses from earlier keystrokes
                if (currentRequestId !== requestIdRef.current) return;

                setTasks(response.items);
                setTotalCount(response.totalCount);
            } catch (err) {
                if (currentRequestId !== requestIdRef.current) return;

                console.error("Failed to fetch tasks:", err);
                setError("Unable to load tasks. Please try again.");
                setTasks([]);
                setTotalCount(0);
            } finally {
                if (currentRequestId === requestIdRef.current) {
                    setIsLoading(false);
                    setIsInitialLoad(false);
                }
            }
        };

        fetchTasks();
    }, [debouncedSearch, priority]);

    const handleLoadMore = async () => {
        if (isLoadingMore || tasks.length >= totalCount) return;

        const nextPage = page + 1;
        const currentRequestId = requestIdRef.current;

        try {
            setIsLoadingMore(true);

            const response = await getAllTasks({
                search: debouncedSearch,
                priority,
                page: nextPage,
                pageSize: 50,
                sortBy: "createdAt",
                sortOrder: "desc",
            });

            if (currentRequestId !== requestIdRef.current) return;

            setTasks((previous) => [
                ...previous,
                ...response.items,
            ]);

            setPage(nextPage);
        } catch (err) {
            if (currentRequestId !== requestIdRef.current) return;

            console.error("Failed to load more tasks:", err);
            setError("Unable to load more tasks. Please try again.");
        } finally {
            if (currentRequestId === requestIdRef.current) {
                setIsLoadingMore(false);
            }
        }
    };

    const handleStatusChange = async (
        task: TaskWithProject,
        newStatus: Task["status"]
    ) => {
        if (task.status === newStatus) return;

        setError("");

        try {
            const updatedTask = await updateTask(task.id, {
                title: task.title,
                description: task.description,
                status: newStatus,
                priority: task.priority,
                dueDate: task.dueDate,
            });

            setTasks((previous) =>
                previous.map((item) =>
                    item.id === updatedTask.id
                        ? { ...item, ...updatedTask }
                        : item
                )
            );
        } catch (err) {
            console.error("Failed to update task:", err);
            setError("Unable to update task status.");
        }
    };

    const getColumnClass = (status: Task["status"]) => {
        return `kanban-column column-${status.toLowerCase().replace(" ", "-")}`;
    };

    const getPriorityClass = (priorityValue: Task["priority"]) => {
        return `priority-${priorityValue.toLowerCase()}`;
    };

    if (isInitialLoad && isLoading) {
        return <div className="projects-state">Loading task board...</div>;
    }

    if (isInitialLoad && error && tasks.length === 0) {
        return (
            <div className="projects-state">
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="kanban-page">

            <div className="kanban-header">
                <div>
                    <h2>Kanban Board</h2>
                    <p>Track your tasks across all projects.</p>
                </div>

                <span className="kanban-total">
                    {tasks.length} / {totalCount} Tasks Loaded
                </span>
            </div>

            <div className="kanban-filters">

                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                >
                    <option value="">All Priorities</option>
                    <option value="Low">Low Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Priority</option>
                </select>

            </div>

            {error && (
                <div className="error-message">{error}</div>
            )}

            <div className="kanban-columns">

                {columns.map((column) => {
                    const columnTasks = tasks.filter(
                        (task) => task.status === column
                    );

                    return (
                        <div className={getColumnClass(column)} key={column}>

                            <div className="kanban-column-header">
                                <h3>{column}</h3>
                                <span>{columnTasks.length}</span>
                            </div>

                            <div className="kanban-task-list">

                                {isLoading && columnTasks.length === 0 ? (
                                    <div className="kanban-empty">
                                        Loading...
                                    </div>
                                ) : columnTasks.length === 0 ? (
                                    <div className="kanban-empty">
                                        No tasks here
                                    </div>
                                ) : (
                                    columnTasks.map((task) => (
                                        <div
                                            className="kanban-task-card"
                                            key={task.id}
                                        >
                                            <h4>{task.title}</h4>

                                            {task.description && (
                                                <p>{task.description}</p>
                                            )}

                                            <div className="kanban-project">
                                                <FolderKanban size={14} />
                                                <span>{task.projectName}</span>
                                            </div>

                                            <div className="kanban-task-meta">
                                                <span className={getPriorityClass(task.priority)}>
                                                    {task.priority}
                                                </span>

                                                {task.dueDate && (
                                                    <span className="kanban-due-date">
                                                        <CalendarDays size={13} />
                                                        {new Date(task.dueDate).toLocaleDateString()}
                                                    </span>
                                                )}
                                            </div>

                                            <select
                                                value={task.status}
                                                onChange={(event) =>
                                                    handleStatusChange(
                                                        task,
                                                        event.target.value as Task["status"]
                                                    )
                                                }
                                            >
                                                {columns.map((status) => (
                                                    <option
                                                        key={status}
                                                        value={status}
                                                    >
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>

                                            <button
                                                className="kanban-view-project"
                                                onClick={() =>
                                                    navigate(`/projects/${task.projectId}`)
                                                }
                                            >
                                                View Project
                                            </button>
                                        </div>
                                    ))
                                )}

                            </div>
                        </div>
                    );
                })}

            </div>

            {tasks.length < totalCount && (
                <div className="kanban-load-more">
                    <button
                        onClick={handleLoadMore}
                        disabled={isLoadingMore}
                    >
                        {isLoadingMore ? "Loading..." : "Load More Tasks"}
                    </button>
                </div>
            )}
        </div>
    );
}

export default KanbanBoard;