import { Check, Circle, Pencil, Trash2 } from "lucide-react";

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <article className={`task-item ${task.completed ? "completed" : ""}`}>
      <button
        className="check-button"
        onClick={() => onToggle(task)}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {task.completed ? <Check size={18} /> : <Circle size={19} />}
      </button>

      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <span className="task-status">{task.completed ? "Completed" : "In progress"}</span>
      </div>

      <div className="task-actions">
        <button className="icon-button" onClick={() => onEdit(task)} aria-label="Edit task">
          <Pencil size={17} />
        </button>
        <button className="icon-button delete-button" onClick={() => onDelete(task._id)} aria-label="Delete task">
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}
