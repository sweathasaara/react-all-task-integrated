import MainLayout from "../../layouts/MainLayout";
import SubscriberChart from "../../components/dashboard/SubscriberChart";
import { useSubscribers } from "../../context/SubscriberContext";

const SubscriberReportsPage = () => {
  const { subscribers } = useSubscribers();
  const premium = subscribers.filter((subscriber) => subscriber.plan === "Premium").length;
  const conversion = subscribers.length ? Math.round((premium / subscribers.length) * 100) : 0;

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Analytics</p>
          <h1>Subscriber Reports</h1>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><h3>{subscribers.length}</h3><p>User Growth</p></div>
        <div className="stat-card"><h3>{premium}</h3><p>Premium Users</p></div>
        <div className="stat-card"><h3>{conversion}%</h3><p>Premium Conversion</p></div>
      </div>
      <div className="charts-grid"><SubscriberChart /></div>
    </MainLayout>
  );
};

export default SubscriberReportsPage;
