import { useState } from "react";

const TaskForm = ({ addTask }) => {

  const [title, setTitle] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    addTask({
      id: Date.now(),
      title,
      description: "New Task",
      priority: "Medium",
      assignedTo: "Admin",
      dueDate: "2026-06-20",
      status: "todo"
    });

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <button type="submit">
        Add Task
      </button>

    </form>
  );
};

export default TaskForm;