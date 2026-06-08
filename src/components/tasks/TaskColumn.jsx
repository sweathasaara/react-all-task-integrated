import TaskCard from "./TaskCard";

const TaskColumn = ({
  title,
  tasks,
  deleteTask
}) => {
  return (
    <div>

      <h2>
        {title}
        ({tasks.length})
      </h2>

      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
        />
      ))}

    </div>
  );
};

export default TaskColumn;