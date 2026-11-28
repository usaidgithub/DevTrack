import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Search,
    FolderKanban,
    CalendarDays,
    ArrowUpDown,
    Pencil,
    Trash2,
} from "lucide-react";

import {
    getAllTasks,
    updateTask,
    deleteTask,
} from "../services/taskService";

import CreateTaskModal from "../components/tasks/CreateTaskModal";

import type {
    Task,
    TaskWithProject,
    CreateTaskRequest,
} from "../types/task";

function Tasks() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState<TaskWithProject[]>([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // Search and filters
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    // Sorting
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");

    // Pagination
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalCount, setTotalCount] = useState(0);

    // Edit & delete action states
    const [editingTask, setEditingTask] = useState<TaskWithProject | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState("");

    const [deletingTaskId, setDeletingTaskId] = useState<number | null>(null);
    const [actionError, setActionError] = useState("");

    useEffect(() => {
        let isActive = true;

        const fetchTasks = async () => {
            try {
                setIsLoading(true);
                setError("");

                const response = await getAllTasks({
                    search,
                    status,
                    priority,
                    page,
                    pageSize: 10,
                    sortBy,
                    sortOrder,
                });

                if (!isActive) return;

                setTasks(response.items);
                setTotalPages(response.totalPages);
                setTotalCount(response.totalCount);
            } catch (err) {
                if (!isActive) return;

                console.error("Failed to fetch tasks:", err);
                setError("Unable to load tasks. Please try again.");
                setTasks([]);
                setTotalPages(0);
                setTotalCount(0);
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        };

        fetchTasks();

        return () => {
            isActive = false;
        };
    }, [search, status, priority, page, sortBy, sortOrder]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusFilterChange = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    const handlePriorityChange = (value: string) => {
        setPriority(value);
        setPage(1);
    };

    const handleSortChange = (value: string) => {
        setSortBy(value);
        setPage(1);
    };

    const toggleSortOrder = () => {
        setSortOrder((previous) =>
            previous === "asc" ? "desc" : "asc"
        );
        setPage(1);
    };

    const openEditModal = (task: TaskWithProject) => {
        setEditingTask(task);
        setFormError("");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        if (isSaving) return;

        setIsModalOpen(false);
        setEditingTask(null);
        setFormError("");
    };

    const handleSubmitTask = async (taskData: CreateTaskRequest) => {
        if (!editingTask) return;

        setFormError("");
        setIsSaving(true);

        try {
            const updatedTask = await updateTask(
                editingTask.id,
                taskData
            );

            setTasks((previous) =>
                previous.map((task) =>
                    task.id === updatedTask.id
                        ? {
                            ...task,
                            ...updatedTask,
                        }
                        : task
                )
            );

            setIsModalOpen(false);
            setEditingTask(null);
        } catch (err) {
            console.error("Failed to update task:", err);
            setFormError("Unable to update task. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteTask = async (task: TaskWithProject) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmed) return;

        setActionError("");
        setDeletingTaskId(task.id);

        try {
            await deleteTask(task.id);

            setTasks((previous) =>
                previous.filter((item) => item.id !== task.id)
            );

            setTotalCount((previous) => Math.max(0, previous - 1));

            if (editingTask?.id === task.id) {
                setIsModalOpen(false);
                setEditingTask(null);
            }

            // If the deleted task was the only item on this page,
            // move back to the previous page.
            if (tasks.length === 1 && page > 1) {
                setPage((previous) => previous - 1);
            }
        } catch (err) {
            console.error("Failed to delete task:", err);
            setActionError("Unable to delete task. Please try again.");
        } finally {
            setDeletingTaskId(null);
        }
    };

    const handleTaskStatusChange = async (
        task: TaskWithProject,
        newStatus: Task["status"]
    ) => {
        if (task.status === newStatus) return;

        setActionError("");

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
            console.error("Failed to update task status:", err);
            setActionError("Unable to update task status.");
        }
    };

    const getPriorityClass = (taskPriority: Task["priority"]) => {
        return `priority-${taskPriority.toLowerCase()}`;
    };

    const formatDate = (date: string | null) => {
        if (!date) return "No deadline";

        return new Date(date).toLocaleDateString();
    };

    return (
        <div className="tasks-page">

            <div className="tasks-page-header">
                <div>
                    <h2>My Tasks</h2>
                    <p>Manage all your tasks across your projects.</p>
                </div>

                <span className="tasks-total">
                    {totalCount} Tasks
                </span>
            </div>

            {/* Search and filters */}

            <div className="tasks-toolbar">

                <div className="tasks-search">
                    <Search size={17} />

                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(event) =>
                            handleSearchChange(event.target.value)
                        }
                    />
                </div>

                <select
                    value={status}
                    onChange={(event) =>
                        handleStatusFilterChange(event.target.value)
                    }
                >
                    <option value="">All Statuses</option>
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <select
                    value={priority}
                    onChange={(event) =>
                        handlePriorityChange(event.target.value)
                    }
                >
                    <option value="">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <select
                    value={sortBy}
                    onChange={(event) =>
                        handleSortChange(event.target.value)
                    }
                >
                    <option value="createdAt">Created Date</option>
                    <option value="title">Title</option>
                    <option value="dueDate">Due Date</option>
                </select>

                <button
                    type="button"
                    className="tasks-sort-button"
                    onClick={toggleSortOrder}
                    title={`Sort ${sortOrder === "asc" ? "ascending" : "descending"}`}
                >
                    <ArrowUpDown size={17} />
                    {sortOrder === "asc" ? "Ascending" : "Descending"}
                </button>

            </div>

            {actionError && (
                <div className="error-message">
                    {actionError}
                </div>
            )}

            {/* Task table */}

            {isLoading ? (
                <div className="projects-state">
                    Loading tasks...
                </div>
            ) : error ? (
                <div className="projects-state">
                    <p>{error}</p>
                </div>
            ) : tasks.length === 0 ? (
                <div className="tasks-empty">
                    <FolderKanban size={40} />

                    <h3>No tasks found</h3>

                    <p>
                        Try changing your search or filters,
                        or create tasks inside your projects.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/projects")}
                    >
                        View Projects
                    </button>
                </div>
            ) : (
                <>
                    <div className="tasks-table-container">

                        <table className="tasks-table">

                            <thead>
                                <tr>
                                    <th>Task</th>
                                    <th>Project</th>
                                    <th>Status</th>
                                    <th>Priority</th>
                                    <th>Due Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {tasks.map((task) => (
                                    <tr key={task.id}>

                                        <td>
                                            <div className="task-table-title">
                                                <strong>{task.title}</strong>

                                                {task.description && (
                                                    <span>
                                                        {task.description}
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="task-table-project">
                                                <FolderKanban size={15} />
                                                {task.projectName}
                                            </div>
                                        </td>

                                        <td>
                                            <select
                                                className="task-table-status-select"
                                                value={task.status}
                                                onChange={(event) =>
                                                    handleTaskStatusChange(
                                                        task,
                                                        event.target.value as Task["status"]
                                                    )
                                                }
                                            >
                                                <option value="Todo">Todo</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Completed">Completed</option>
                                            </select>
                                        </td>

                                        <td>
                                            <span className={getPriorityClass(task.priority)}>
                                                {task.priority}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="task-table-date">
                                                <CalendarDays size={14} />
                                                {formatDate(task.dueDate)}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="task-table-actions">

                                                <button
                                                    type="button"
                                                    className="task-action-edit"
                                                    onClick={() => openEditModal(task)}
                                                    title="Edit task"
                                                >
                                                    <Pencil size={15} />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="task-action-delete"
                                                    onClick={() => handleDeleteTask(task)}
                                                    disabled={deletingTaskId === task.id}
                                                    title="Delete task"
                                                >
                                                    <Trash2 size={15} />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="task-view-button"
                                                    onClick={() =>
                                                        navigate(`/projects/${task.projectId}`)
                                                    }
                                                >
                                                    View Project
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>

                    {/* Pagination */}

                    <div className="tasks-pagination">

                        <span>
                            Page {page} of {totalPages}
                        </span>

                        <div>
                            <button
                                type="button"
                                onClick={() =>
                                    setPage((previous) => previous - 1)
                                }
                                disabled={page <= 1}
                            >
                                Previous
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setPage((previous) => previous + 1)
                                }
                                disabled={page >= totalPages}
                            >
                                Next
                            </button>
                        </div>

                    </div>
                </>
            )}

            <CreateTaskModal
                isOpen={isModalOpen}
                projectName={editingTask?.projectName ?? ""}
                editingTask={editingTask}
                isSaving={isSaving}
                error={formError}
                onClose={closeModal}
                onSubmit={handleSubmitTask}
            />

        </div>
    );
}

export default Tasks;