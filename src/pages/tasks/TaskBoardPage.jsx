import { useMemo, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { useAuth } from "../../context/AuthContext";
import { useTasks } from "../../context/TaskContext";

const columns = [
  { key: "todo", title: "To Do" },
  { key: "progress", title: "In Progress" },
  { key: "review", title: "Review" },
  { key: "completed", title: "Completed" },
];

const emptyTask = {
  title: "",
  description: "",
  priority: "Medium",
  assignedTo: "Admin123",
  dueDate: "2026-06-20",
  status: "todo",
};

const TaskBoardPage = ({ initialFilter = "all" }) => {
  const { user } = useAuth();
  const { tasks, addTask, deleteTask, updateTaskStatus } = useTasks();
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [form, setForm] = useState(emptyTask);
  const canManage = user?.role === "admin";

  const visibleTasks = useMemo(() => {
    return tasks
      .filter((task) => canManage || task.assignedTo.toLowerCase() === user.username.toLowerCase())
      .filter((task) => initialFilter !== "completed" || task.status === "completed")
      .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
      .filter((task) => priority === "All" || task.priority === priority);
  }, [canManage, initialFilter, priority, search, tasks, user.username]);

  const handleSubmit = (event) => {
    event.preventDefault();
    addTask(form);
    setForm(emptyTask);
  };

  const moveTask = (task, direction) => {
    const index = columns.findIndex((column) => column.key === task.status);
    const next = columns[index + direction];
    if (next) updateTaskStatus(task.id, next.key);
  };

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Production Workflow</p>
          <h1>Task Management Board</h1>
        </div>
      </div>

      {canManage && (
        <form className="panel form-grid" onSubmit={handleSubmit}>
          <label>Title<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
          <label>Assigned User<input required value={form.assignedTo} onChange={(event) => setForm({ ...form, assignedTo: event.target.value })} /></label>
          <label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option>High</option><option>Medium</option><option>Low</option></select></label>
          <label>Due Date<input type="date" value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label>
          <label className="full-span">Description<textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <button className="primary-action" type="submit">Create Task</button>
        </form>
      )}

      <section className="toolbar">
        <label><span>Search Tasks</span><input value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <label><span>Priority</span><select value={priority} onChange={(event) => setPriority(event.target.value)}><option>All</option><option>High</option><option>Medium</option><option>Low</option></select></label>
      </section>

      <div className="kanban-board">
        {columns.map((column) => {
          const columnTasks = visibleTasks.filter((task) => task.status === column.key);
          return (
            <section className="kanban-column" key={column.key}>
              <h2>{column.title} <span>{columnTasks.length}</span></h2>
              {columnTasks.map((task) => {
                const overdue = new Date(task.dueDate) < new Date() && task.status !== "completed";
                return (
                  <article className={overdue ? "task-card overdue" : "task-card"} key={task.id}>
                    <div className="task-card-head">
                      <h3>{task.title}</h3>
                      <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                    </div>
                    <p>{task.description}</p>
                    <small>Assigned to {task.assignedTo}</small>
                    <strong>Due {task.dueDate}</strong>
                    <div className="card-actions">
                      <button onClick={() => moveTask(task, -1)}>Back</button>
                      <button onClick={() => moveTask(task, 1)}>Move</button>
                      {canManage && <button onClick={() => deleteTask(task.id)}>Delete</button>}
                    </div>
                  </article>
                );
              })}
            </section>
          );
        })}
      </div>
    </MainLayout>
  );
};

export default TaskBoardPage;
