import { createContext, useContext, useMemo, useState } from "react";

import mockSubscribers from "../data/mockSubscribers";
import { getRegisteredUsers } from "../utils/storage";

const SubscriberContext =
  createContext();

export const SubscriberProvider =
({ children }) => {

  const registeredSubscribers = useMemo(
    () =>
      getRegisteredUsers().map((user, index) => ({
        id: `registered-${index}`,
        username: user.username,
        email: user.email,
        plan: user.plan || "Basic",
        joined: user.joined || "2026-06-02",
        favoritesCount: 0,
        watchlistCount: 0,
        lastActivity: "Registered account",
      })),
    []
  );

  const [subscribers, setSubscribers] = useState([
    ...mockSubscribers,
    ...registeredSubscribers,
  ]);

  const deleteSubscriber =
    (id) => {

    setSubscribers(
      subscribers.filter(
        (user) =>
          user.id !== id
      )
    );
  };

  const updateSubscriberPlan = (username, plan) => {
    setSubscribers((current) =>
      current.map((subscriber) =>
        subscriber.username.toLowerCase() === username.toLowerCase()
          ? { ...subscriber, plan, lastActivity: `Upgraded to ${plan}` }
          : subscriber
      )
    );
  };

  return (
    <SubscriberContext.Provider
      value={{
        subscribers,
        deleteSubscriber,
        updateSubscriberPlan
      }}
    >
      {children}
    </SubscriberContext.Provider>
  );
};

export const useSubscribers =
() => {
  return useContext(
    SubscriberContext
  );
};
