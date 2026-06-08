import PriorityBadge from "./PriorityBadge";
const TaskCard = ({
  task,
  deleteTask
}) => {

  const overdue =
    new Date(task.dueDate)
    < new Date();

  return (
    <div
      style={{
        border:
          overdue
            ? "2px solid red"
            : "1px solid gray",
        padding: "10px",
        marginBottom: "10px"
      }}
    >

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <PriorityBadge
        priority={task.priority}
      />

      <p>
        Assigned:
        {task.assignedTo}
      </p>

      <p>
        Due:
        {task.dueDate}
      </p>

      <button
        onClick={() =>
          deleteTask(task.id)
        }
      >
        Delete
      </button>

    </div>
  );
};

export default TaskCard;
