import MainLayout from "../../layouts/MainLayout";
import { useSubscribers } from "../../context/SubscriberContext";

const ActivityLogsPage = () => {
  const { subscribers } = useSubscribers();

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Subscriber Signals</p>
          <h1>Activity Logs</h1>
        </div>
      </div>
      <section className="panel activity-list">
        {subscribers.map((subscriber) => (
          <div className="activity-row" key={subscriber.id}>
            <span>{subscriber.username}</span>
            <p>{subscriber.lastActivity}</p>
          </div>
        ))}
      </section>
    </MainLayout>
  );
};

export default ActivityLogsPage;
