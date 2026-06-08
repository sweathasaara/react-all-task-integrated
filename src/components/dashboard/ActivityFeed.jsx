const ActivityFeed = ({ activities }) => {
  return (
    <div className="activity-feed">

      <h3>Recent Activities</h3>

      <ul>
        {activities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

    </div>
  );
};

export default ActivityFeed;