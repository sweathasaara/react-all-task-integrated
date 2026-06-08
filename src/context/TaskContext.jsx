import { createContext, useContext, useEffect, useState } from "react";
import mockTasks from "../data/mockTasks";

const TaskContext = createContext();
const TASKS_KEY = "cineflow_tasks";
const readTasks = () => {
  try {
    return JSON.parse(localStorage.getItem(TASKS_KEY)) || mockTasks;
  } catch {
    return mockTasks;
  }
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(readTasks);

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((current) => [
      ...current,
      {
        ...task,
        id: Date.now(),
      },
    ]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateTaskStatus = (id, status) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, status }
          : task
      )
    );
  };

  const updateTask = (id, updates) => {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, ...updates } : task)
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        updateTaskStatus,
        updateTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  return useContext(TaskContext);
};
