import { useMemo, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { useSubscribers } from "../../context/SubscriberContext";

const SubscriberManagementPage = () => {
  const { subscribers } = useSubscribers();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredUsers = useMemo(
    () =>
      subscribers
        .filter((subscriber) => subscriber.username.toLowerCase().includes(search.toLowerCase()))
        .filter((subscriber) => filter === "All" || subscriber.plan === filter),
    [filter, search, subscribers]
  );

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Admin Directory</p>
          <h1>Subscriber Management</h1>
        </div>
      </div>
      <section className="toolbar">
        <label><span>Search Subscribers</span><input value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <label><span>Plan</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option><option>Premium</option><option>Basic</option></select></label>
      </section>
      <div className="table-panel">
        <table>
          <thead><tr><th>Username</th><th>Email</th><th>Join Date</th><th>Plan</th><th>Favorites</th><th>Watchlist</th></tr></thead>
          <tbody>
            {filteredUsers.map((subscriber) => (
              <tr key={subscriber.id}>
                <td>{subscriber.username}</td>
                <td>{subscriber.email}</td>
                <td>{subscriber.joined}</td>
                <td><span className="status-pill">{subscriber.plan}</span></td>
                <td>{subscriber.favoritesCount}</td>
                <td>{subscriber.watchlistCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
};

export default SubscriberManagementPage;
