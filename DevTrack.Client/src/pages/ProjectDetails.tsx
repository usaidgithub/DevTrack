import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    FolderKanban,
    CalendarDays,
    ListTodo,
    Plus,
    Pencil,
    Trash2,
} from "lucide-react";

import CreateTaskModal from "../components/tasks/CreateTaskModal";
import { getProjectById } from "../services/projectService";
import {
    getProjectTasks,
    createTask,
    updateTask,
    deleteTask,
} from "../services/taskService";

import type { Project } from "../types/project";
import type { Task, CreateTaskRequest } from "../types/task";

function ProjectDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState<Project | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // Add task modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState("");

    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [deletingTaskId, setDeletingTaskId] = useState<number | null>(null);

    const [taskActionError, setTaskActionError] = useState("");

    useEffect(() => {
        const fetchProjectDetails = async () => {
            try {
                setIsLoading(true);
                setError("");

                if (!id || !/^\d+$/.test(id)) {
                    setError("Invalid project ID.");
                    return;
                }

                const projectId = Number(id);

                const [projectData, taskData] = await Promise.all([
                    getProjectById(projectId),
                    getProjectTasks(projectId, {
                        page: 1,
                        pageSize: 50,
                        sortBy: "createdAt",
                        sortOrder: "desc",
                    }),
                ]);

                setProject(projectData);
                setTasks(taskData.items);
            } catch (err) {
                console.error("Failed to fetch project details:", err);
                setError("Unable to load project details. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProjectDetails();
    }, [id]);

    // Open create task modal
    const openCreateModal = () => {
        setEditingTask(null);
        setFormError("");
        setIsModalOpen(true);
    };
    //Open Edit Modal
    const openEditModal = (task: Task) => {
        setEditingTask(task);
        setFormError("");
        setIsModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
        if (isSaving) return;

        setIsModalOpen(false);
        setEditingTask(null);
        setFormError("");
    };

    // Create task
    const handleSubmitTask = async (taskData: CreateTaskRequest) => {
        if (!id || !/^\d+$/.test(id)) {
            setFormError("Invalid project ID.");
            return;
        }

        setFormError("");
        setIsSaving(true);

        try {
            if (editingTask) {
                const updatedTask = await updateTask(
                    editingTask.id,
                    taskData
                );

                setTasks((previous) =>
                    previous.map((task) =>
                        task.id === updatedTask.id
                            ? updatedTask
                            : task
                    )
                );
            } else {
                const newTask = await createTask(
                    Number(id),
                    taskData
                );

                setTasks((previous) =>
                    [newTask, ...previous].slice(0, 50)
                );
            }

            setIsModalOpen(false);
            setEditingTask(null);

        } catch (err) {
            console.error("Failed to save task:", err);

            setFormError(
                editingTask
                    ? "Unable to update task. Please try again."
                    : "Unable to create task. Please try again."
            );
        } finally {
            setIsSaving(false);
        }
    };

    const handleStatusChange = async (
        task: Task,
        newStatus: Task["status"]
    ) => {
        if (task.status === newStatus) return;

        setTaskActionError("");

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
                    item.id === updatedTask.id ? updatedTask : item
                )
            );
        } catch (err) {
            console.error("Failed to update task status:", err);
            setTaskActionError("Unable to update task status. Please try again.");
        }
    };

    const handleDeleteTask = async (task: Task) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingTaskId(task.id);

            await deleteTask(task.id);

            setTasks((previous) =>
                previous.filter((item) => item.id !== task.id)
            );

        } catch (err) {
            console.error("Failed to delete task:", err);

            setError("Unable to delete task. Please try again.");
        } finally {
            setDeletingTaskId(null);
        }
    };

    if (isLoading) {
        return <div className="projects-state">Loading project...</div>;
    }

    if (error || !project) {
        return (
            <div className="projects-state projects-error">
                <p>{error || "Project not found."}</p>

                <button
                    type="button"
                    onClick={() => navigate("/projects")}
                >
                    Back to Projects
                </button>
            </div>
        );
    }

    return (
        <div className="project-details-page">

            <button
                type="button"
                className="secondary-button"
                onClick={() => navigate("/projects")}
            >
                <ArrowLeft size={18} />
                Back to Projects
            </button>

            {/* Project information */}

            <div className="project-details-header">
                <div className="project-card-icon">
                    <FolderKanban size={24} />
                </div>

                <div>
                    <h2>{project.name}</h2>

                    <p>
                        {project.description || "No description provided."}
                    </p>
                </div>
            </div>

            <div className="project-details-info">

                <div>
                    <CalendarDays size={18} />

                    <span>Created</span>

                    <strong>
                        {new Date(project.createdAt).toLocaleDateString()}
                    </strong>
                </div>

                <div>
                    <CalendarDays size={18} />

                    <span>Deadline</span>

                    <strong>
                        {project.deadline
                            ? new Date(
                                `${project.deadline.slice(0, 10)}T00:00:00`
                            ).toLocaleDateString()
                            : "Not set"}
                    </strong>
                </div>

            </div>

            {/* Project tasks */}

            <div className="project-tasks-section">

                <div className="project-tasks-heading">
                    <div>
                        <h3>Project Tasks</h3>
                        <p>Manage the tasks associated with this project.</p>
                    </div>

                    <button
                        type="button"
                        className="primary-button"
                        onClick={openCreateModal}
                    >
                        <Plus size={18} />
                        Add Task
                    </button>
                </div>

                <div className="tasks-summary">
                    <ListTodo size={20} />

                    <span>
                        {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
                    </span>
                </div>

                {tasks.length === 0 ? (
                    <div className="projects-empty">
                        <ListTodo size={38} />

                        <h3>No tasks yet</h3>

                        <p>
                            Start by creating your first task for this project.
                        </p>
                    </div>
                ) : (
                    <div className="project-task-list">

                        {tasks.map((task) => (

                            <div className="project-task-card" key={task.id}>

                                <div className="project-task-main">
                                    <h4>{task.title}</h4>

                                    <p>
                                        {task.description ||
                                            "No description provided."}
                                    </p>

                                    <div className="project-task-actions">
                                        <button
                                            type="button"
                                            title="Edit task"
                                            aria-label={`Edit ${task.title}`}
                                            onClick={() => openEditModal(task)}
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            title="Delete task"
                                            aria-label={`Delete ${task.title}`}
                                            disabled={deletingTaskId === task.id}
                                            onClick={() => handleDeleteTask(task)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="project-task-meta">

                                    <span className={`task-status status-${task.status.toLowerCase().replace(" ", "-")}`}>
                                        {task.status}
                                    </span>

                                    <span className={`task-priority priority-${task.priority.toLowerCase()}`}>
                                        {task.priority}
                                    </span>

                                    <span>
                                        {task.dueDate
                                            ? new Date(
                                                `${task.dueDate.slice(0, 10)}T00:00:00`
                                            ).toLocaleDateString()
                                            : "No due date"}
                                    </span>

                                </div>

                                <div className="task-status-control">
                                    <label htmlFor={`task-status-${task.id}`}>
                                        Status: 
                                    </label>

                                    <select
                                        id={`task-status-${task.id}`}
                                        value={task.status}
                                        onChange={(event) =>
                                            handleStatusChange(
                                                task,
                                                event.target.value as Task["status"]
                                            )
                                        }
                                    >
                                        <option value="Todo">Todo</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                            </div>
                        ))}

                        {taskActionError && (
                            <div className="error-message">
                                {taskActionError}
                            </div>
                        )}
                    </div>
                )}

            </div>

            {/* Create Task Modal */}

            <CreateTaskModal
                isOpen={isModalOpen}
                projectName={project.name}
                isSaving={isSaving}
                error={formError}
                editingTask={editingTask}
                onClose={closeModal}
                onSubmit={handleSubmitTask}
            />

        </div>
    );
}

export default ProjectDetails;