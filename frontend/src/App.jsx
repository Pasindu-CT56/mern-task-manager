import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ClipboardList, ListTodo } from "lucide-react";
import TaskForm from "./components/TaskForm.jsx";
import TaskItem from "./components/TaskItem.jsx";
import { getTasks, createTask, updateTask, deleteTask } from "./services/taskService.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(`${err.message}. Make sure the backend and MongoDB are running.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const counts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length
  }), [tasks]);

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const handleSubmit = async (values) => {
    try {
      setError("");
      if (editingTask) {
        const updated = await updateTask(editingTask._id, values);
        setTasks((current) => current.map((task) => task._id === updated._id ? updated : task));
        setEditingTask(null);
      } else {
        const created = await createTask(values);
        setTasks((current) => [created, ...current]);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (task) => {
    try {
      const updated = await updateTask(task._id, { completed: !task.completed });
      setTasks((current) => current.map((item) => item._id === updated._id ? updated : item));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-icon"><ListTodo size={21} /></span>
          <span>TaskFlow</span>
        </a>
        <span className="stack-label">MERN STACK PROJECT</span>
      </header>

      <section className="hero">
        <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
        <h1>Make today <span>count.</span></h1>
        <p>Keep your tasks organized and make progress one step at a time.</p>
      </section>

      <section className="stats-grid" aria-label="Task statistics">
        <div className="stat-card">
          <span className="stat-icon"><ClipboardList size={19} /></span>
          <div><strong>{counts.all}</strong><span>Total tasks</span></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon active-icon"><ListTodo size={19} /></span>
          <div><strong>{counts.active}</strong><span>In progress</span></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon complete-icon"><CheckCircle2 size={19} /></span>
          <div><strong>{counts.completed}</strong><span>Completed</span></div>
        </div>
      </section>

      {error && <div className="error-message" role="alert">{error}</div>}

      <section className="workspace">
        <TaskForm
          editingTask={editingTask}
          onSubmit={handleSubmit}
          onCancel={() => setEditingTask(null)}
        />

        <div className="task-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">OVERVIEW</span>
              <h2>Your tasks</h2>
            </div>
            <span className="task-count">{visibleTasks.length} tasks</span>
          </div>

          <div className="filter-tabs">
            {["all", "active", "completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "filter-tab selected" : "filter-tab"}
                onClick={() => setFilter(item)}
              >
                {item[0].toUpperCase() + item.slice(1)}
                <span>{counts[item]}</span>
              </button>
            ))}
          </div>

          {loading ? (
            <div className="empty-state">Loading tasks...</div>
          ) : visibleTasks.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><ClipboardList size={25} /></span>
              <h3>{filter === "all" ? "No tasks yet" : `No ${filter} tasks`}</h3>
              <p>{filter === "all" ? "Add your first task using the form." : "Try another filter or add a new task."}</p>
            </div>
          ) : (
            <div className="task-list">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task._id}
                  task={task}
                  onToggle={handleToggle}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <footer>Built with MongoDB, Express, React and Node.js</footer>
    </main>
  );
}
