const SubscriberFilter = ({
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

      <option value="Premium">
        Premium
      </option>

      <option value="Basic">
        Basic
      </option>
    </select>
  );
};

export default SubscriberFilter;