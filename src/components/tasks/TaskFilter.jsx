const TaskFilter = ({
  filter,
  setFilter
}) => {
  return (
    <select
      value={filter}
      onChange={(e) =>
        setFilter(e.target.value)
      }
    >
      <option value="All">
        All
      </option>

      <option value="High">
        High
      </option>

      <option value="Medium">
        Medium
      </option>

      <option value="Low">
        Low
      </option>
    </select>
  );
};

export default TaskFilter;