import MainLayout from "../../layouts/MainLayout";
import { useSubscribers } from "../../context/SubscriberContext";

const PremiumSubscribersPage = () => {
  const { subscribers } = useSubscribers();
  const premiumUsers = subscribers.filter((user) => user.plan === "Premium");

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Premium Segment</p>
          <h1>Premium Subscribers</h1>
        </div>
      </div>
      <div className="cards-grid">
        {premiumUsers.map((user) => (
          <article className="panel" key={user.id}>
            <h3>{user.username}</h3>
            <p>{user.email}</p>
            <p>Favorites: {user.favoritesCount}</p>
            <p>Watchlist: {user.watchlistCount}</p>
          </article>
        ))}
      </div>
    </MainLayout>
  );
};

export default PremiumSubscribersPage;
