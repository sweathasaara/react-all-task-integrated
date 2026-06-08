const MovieSearch = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search Movies"
      value={value}
      onChange={onChange}
    />
  );
};

export default MovieSearch;