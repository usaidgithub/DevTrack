import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { X } from "lucide-react";

import type {
    Task,
    CreateTaskRequest,
    UpdateTaskRequest,
} from "../../types/task";

export type TaskFormData = {
    title: string;
    description: string;
    status: CreateTaskRequest["status"];
    priority: CreateTaskRequest["priority"];
    dueDate: string;
};

const initialFormData: TaskFormData = {
    title: "",
    description: "",
    status: "Todo",
    priority: "Medium",
    dueDate: "",
};

type CreateTaskModalProps = {
    isOpen: boolean;
    projectName: string;
    isSaving: boolean;
    error: string;
    editingTask: Task | null;
    onClose: () => void;
    onSubmit: (taskData: CreateTaskRequest | UpdateTaskRequest) => Promise<void> | void;
};

function CreateTaskModal({
    isOpen,
    projectName,
    isSaving,
    error,
    editingTask,
    onClose,
    onSubmit,
}: CreateTaskModalProps) {
    const [formData, setFormData] = useState<TaskFormData>(initialFormData);

    useEffect(() => {
        if (isOpen) {
            if (editingTask) {
                setFormData({
                    title: editingTask.title,
                    description: editingTask.description,
                    status: editingTask.status,
                    priority: editingTask.priority,
                    dueDate: editingTask.dueDate
                        ? editingTask.dueDate.slice(0, 10)
                        : "",
                });
            } else {
                setFormData(initialFormData);
            }
        }
    }, [isOpen, editingTask]);

    if (!isOpen) {
        return null;
    }

    const handleClose = () => {
        if (isSaving) return;
        setFormData(initialFormData);
        onClose();
    };

    const handleInputChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const taskData: CreateTaskRequest = {
            ...formData,
            dueDate: formData.dueDate || null,
        };

        await onSubmit(taskData);
    };

    return (
        <div
            className="modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    handleClose();
                }
            }}
        >
            <div className="project-modal">
                <div className="modal-header">
                    <div>
                        <h3>{editingTask ? "Edit Task" : "Create New Task"}</h3>
                        <p>
                            {editingTask
                                ? "Update the information for this task."
                                : `Add a task to ${projectName}.`}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={handleClose}
                        disabled={isSaving}
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleFormSubmit}>
                    {/* Task title */}
                    <div className="form-group">
                        <label htmlFor="task-title">Task Title</label>

                        <input
                            id="task-title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="Enter task title"
                            minLength={3}
                            maxLength={150}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="form-group">
                        <label htmlFor="task-description">Description</label>

                        <textarea
                            id="task-description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Describe your task"
                            maxLength={1000}
                            rows={4}
                        />
                    </div>

                    {/* Status and Priority */}
                    <div className="task-form-row">
                        <div className="form-group">
                            <label htmlFor="task-status">Status</label>

                            <select
                                id="task-status"
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                            >
                                <option value="Todo">Todo</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="task-priority">Priority</label>

                            <select
                                id="task-priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleInputChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    {/* Due date */}
                    <div className="form-group">
                        <label htmlFor="task-due-date">Due Date</label>

                        <input
                            id="task-due-date"
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleInputChange}
                        />
                    </div>

                    {error && <p className="form-error">{error}</p>}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={handleClose}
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
                                ? editingTask ? "Saving..." : "Creating..."
                                : editingTask ? "Save Changes" : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateTaskModal;