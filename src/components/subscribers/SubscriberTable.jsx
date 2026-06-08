import { useSubscribers }
from "../../context/SubscriberContext";

const SubscriberTable = ({
  subscribers
}) => {

  const {
    deleteSubscriber
  } = useSubscribers();

  return (
    <table>

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Plan</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {subscribers.map(
          (user) => (
            <tr key={user.id}>

              <td>
                {user.username}
              </td>

              <td>
                {user.email}
              </td>

              <td>
                {user.plan}
              </td>

              <td>
                <button
                  onClick={() =>
                    deleteSubscriber(
                      user.id
                    )
                  }
                >
                  Delete
                </button>
              </td>

            </tr>
          )
        )}

      </tbody>

    </table>
  );
};

export default SubscriberTable;