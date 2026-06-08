const SubscriberSearch = ({
  search,
  setSearch
}) => {
  return (
    <input
      type="text"
      placeholder="Search Subscriber"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
};

export default SubscriberSearch;