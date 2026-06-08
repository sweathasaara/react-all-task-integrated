const TaskSearch = ({
  search,
  setSearch
}) => {
  return (
    <input
      type="text"
      placeholder="Search Task"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
};

export default TaskSearch;