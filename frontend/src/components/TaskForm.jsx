import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";

export default function TaskForm({ editingTask, onSubmit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setTitle(editingTask?.title || "");
    setDescription(editingTask?.description || "");
  }, [editingTask]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), description: description.trim() });
    setTitle("");
    setDescription("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">{editingTask ? "UPDATE TASK" : "NEW TASK"}</span>
          <h2>{editingTask ? "Edit your task" : "What needs to be done?"}</h2>
        </div>
        {editingTask && (
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Cancel editing">
            <X size={18} />
          </button>
        )}
      </div>

      <label htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="e.g. Complete project documentation"
        maxLength={120}
        required
      />

      <label htmlFor="task-description">Description <span>(optional)</span></label>
      <textarea
        id="task-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Add a few details..."
        rows={3}
        maxLength={500}
      />

      <div className="form-actions">
        {editingTask && <button className="secondary-button" type="button" onClick={onCancel}>Cancel</button>}
        <button className="primary-button" type="submit">
          {editingTask ? <Save size={17} /> : <Plus size={18} />}
          {editingTask ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
}
