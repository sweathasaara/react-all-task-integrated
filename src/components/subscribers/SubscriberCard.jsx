const SubscriberCard = ({
  subscriber
}) => {
  return (
    <div className="subscriber-card">

      <h3>
        {subscriber.username}
      </h3>

      <p>
        {subscriber.email}
      </p>

      <p>
        {subscriber.plan}
      </p>

    </div>
  );
};

export default SubscriberCard;