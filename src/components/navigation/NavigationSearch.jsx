import { useState } from "react";

const NavigationSearch = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="nav-search">
      <input
        type="text"
        placeholder="Search Movies, Users, Tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default NavigationSearch;