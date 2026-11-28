
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FolderKanban,
    Plus,
    Pencil,
    Trash2,
    X,
    AlertCircle,
} from "lucide-react";

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../services/projectService";

import type {
    Project,
    CreateProjectRequest,
} from "../types/project";

function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const [formData, setFormData] = useState<CreateProjectRequest>({
        name: "",
        description: "",
        deadline: "",
    });

    const [isSaving, setIsSaving] = useState(false);
    const [formError, setFormError] = useState("");

    const [deletingProjectId, setDeletingProjectId] = useState<number | null>(
        null
    );

    const navigate = useNavigate();

    const fetchProjects = async () => {
        try {
            setIsLoading(true);
            setError("");

            const data = await getProjects();

            setProjects(data);
        } catch (err) {
            console.error("Failed to fetch projects:", err);
            setError("Unable to load projects. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const openCreateModal = () => {
        setEditingProject(null);

        setFormData({
            name: "",
            description: "",
            deadline: "",
        });

        setFormError("");
        setIsModalOpen(true);
    };

    const openEditModal = (project: Project) => {
        setEditingProject(project);

        setFormData({
            name: project.name,
            description: project.description,
            deadline: project.deadline
                ? project.deadline.slice(0, 10)
                : "",
        });

        setFormError("");
        setIsModalOpen(true);
    };

    const closeModal = () => {
        if (isSaving) return;

        setIsModalOpen(false);
        setEditingProject(null);
        setFormError("");
    };

    const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setFormError("");
        setIsSaving(true);

        try {
            if (editingProject) {
                const projectData = {
                    ...formData,
                    deadline: formData.deadline || null,
                };

                const updatedProject = await updateProject(
                    editingProject.id,
                    projectData
                );

                setProjects((previous) =>
                    previous.map((project) =>
                        project.id === updatedProject.id
                            ? updatedProject
                            : project
                    )
                );
            } else {
                const projectData = {
                    ...formData,
                    deadline: formData.deadline || null,
                };

                const newProject = await createProject(projectData);

                setProjects((previous) => [
                    newProject,
                    ...previous,
                ]);
            }

            setIsModalOpen(false);
            setEditingProject(null);

        } catch (err) {
            console.error("Failed to save project:", err);
            setFormError("Unable to save project. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (project: Project) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${project.name}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingProjectId(project.id);

            await deleteProject(project.id);

            setProjects((previous) =>
                previous.filter(
                    (item) => item.id !== project.id
                )
            );
        } catch (err) {
            console.error("Failed to delete project:", err);
            setError("Unable to delete project. Please try again.");
        } finally {
            setDeletingProjectId(null);
        }
    };

    return (
        <div className="projects-page">

            <div className="projects-heading">
                <div>
                    <h2>All Projects</h2>
                    <p>
                        Organize and manage all your projects in one place.
                    </p>
                </div>

                <button
                    type="button"
                    className="primary-button"
                    onClick={openCreateModal}
                >
                    <Plus size={18} />
                    <span>New Project</span>
                </button>
            </div>

            <div className="projects-summary">
                <FolderKanban size={20} />
                <span>
                    {projects.length}{" "}
                    {projects.length === 1 ? "Project" : "Projects"}
                </span>
            </div>

            {isLoading ? (
                <div className="projects-state">
                    Loading projects...
                </div>
            ) : error ? (
                <div className="projects-state projects-error">
                    <AlertCircle size={22} />
                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={fetchProjects}
                    >
                        Retry
                    </button>
                </div>
            ) : projects.length === 0 ? (
                <div className="projects-empty">
                    <FolderKanban size={38} />

                    <h3>No projects yet</h3>

                    <p>
                        Create your first project to start organizing
                        your work.
                    </p>

                    <button
                        type="button"
                        className="primary-button"
                        onClick={openCreateModal}
                    >
                        <Plus size={18} />
                        Create Project
                    </button>
                </div>
            ) : (
                <div className="projects-grid">
                    {projects.map((project) => (
                        <div
                            className="project-card"
                            key={project.id}
                            onClick={() => navigate(`/projects/${project.id}`)}
                        >
                            <div className="project-card-header">
                                <div className="project-card-icon">
                                    <FolderKanban size={21} />
                                </div>

                                <div className="project-card-actions">
                                    <button
                                        type="button"
                                        title="Edit project"
                                        aria-label={`Edit ${project.name}`}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            openEditModal(project);
                                        }}
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        type="button"
                                        title="Delete project"
                                        aria-label={`Delete ${project.name}`}
                                        disabled={deletingProjectId === project.id}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            handleDelete(project);
                                        }}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <h3>{project.name}</h3>

                            <p className="project-description">
                                {project.description ||
                                    "No description provided."}
                            </p>

                            <div className="project-card-footer">
                                <div className="project-date-info">
                                    <span>Created</span>
                                    <span>
                                        {new Date(project.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="project-date-info">
                                    <span>Deadline</span>
                                    <span>
                                        {project.deadline
                                            ? new Date(
                                                `${project.deadline.slice(0, 10)}T00:00:00`
                                            ).toLocaleDateString()
                                            : "Not set"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <div
                    className="modal-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeModal();
                        }
                    }}
                >
                    <div className="project-modal">

                        <div className="modal-header">
                            <div>
                                <h3>
                                    {editingProject
                                        ? "Edit Project"
                                        : "Create New Project"}
                                </h3>

                                <p>
                                    {editingProject
                                        ? "Update your project information."
                                        : "Add a new project to your workspace."}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={closeModal}
                                disabled={isSaving}
                                aria-label="Close modal"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label htmlFor="project-name">
                                    Project Name
                                </label>

                                <input
                                    id="project-name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Enter project name"
                                    minLength={3}
                                    maxLength={100}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="project-description">
                                    Description
                                </label>

                                <textarea
                                    id="project-description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Describe your project"
                                    maxLength={500}
                                    rows={4}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="project-deadline">
                                    Project Deadline
                                </label>

                                <input
                                    id="project-deadline"
                                    type="date"
                                    name="deadline"
                                    value={formData.deadline ?? ""}
                                    onChange={handleInputChange}
                                />
                            </div>

                            {formError && (
                                <p className="form-error">
                                    {formError}
                                </p>
                            )}

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={closeModal}
                                    disabled={isSaving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={isSaving}
                                >
                                    {isSaving
                                        ? "Saving..."
                                        : editingProject
                                            ? "Save Changes"
                                            : "Create Project"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Projects;
