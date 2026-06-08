import { createContext, useContext, useState } from "react";
import { ADMIN_CREDENTIALS } from "../data/adminCredentials";
import {
  saveUser,
  getUser,
  removeUser,
  getRegisteredUsers,
  saveRegisteredUsers,
} from "../utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getUser());

  const login = (username, password) => {
    const cleanUsername = username.trim();

    if (
      cleanUsername === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      const admin = {
        username: cleanUsername,
        email: "admin@cineflow.app",
        role: "admin",
        avatar: "",
      };

      setUser(admin);
      saveUser(admin);

      return {
        success: true,
        user: admin,
      };
    }

    const users = getRegisteredUsers();

    const existingUser = users.find(
      (user) =>
        user.username.toLowerCase() === cleanUsername.toLowerCase() &&
        user.password === password
    );

    if (existingUser) {
      const normalUser = {
        username: existingUser.username,
        email: existingUser.email,
        role: "user",
        plan: existingUser.plan || "Basic",
        avatar: existingUser.avatar || "",
      };

      setUser(normalUser);
      saveUser(normalUser);

      return {
        success: true,
        user: normalUser,
      };
    }

    return {
      success: false,
      message: "Invalid credentials",
    };
  };

  const register = (newUser) => {
    const users = getRegisteredUsers();
    const usernameTaken = users.some(
      (user) => user.username.toLowerCase() === newUser.username.trim().toLowerCase()
    );

    if (usernameTaken || newUser.username.trim().toLowerCase() === ADMIN_CREDENTIALS.username.toLowerCase()) {
      return {
        success: false,
        message: "Username already exists",
      };
    }

    users.push({
      ...newUser,
      username: newUser.username.trim(),
      email: newUser.email.trim(),
      role: "user",
      plan: "Basic",
      joined: new Date().toISOString().slice(0, 10),
      avatar: "",
    });

    saveRegisteredUsers(users);

    return {
      success: true,
    };
  };

  const updateProfile = (updates) => {
    const nextUser = {
      ...user,
      ...updates,
    };
    setUser(nextUser);
    saveUser(nextUser);

    if (nextUser.role === "user") {
      const users = getRegisteredUsers().map((registeredUser) =>
        registeredUser.username === user.username
          ? { ...registeredUser, ...updates }
          : registeredUser
      );
      saveRegisteredUsers(users);
    }
  };

  const upgradeToPremium = () => {
    const nextUser = {
      ...user,
      plan: "Premium",
    };

    setUser(nextUser);
    saveUser(nextUser);

    if (nextUser.role === "user") {
      const users = getRegisteredUsers().map((registeredUser) =>
        registeredUser.username === user.username
          ? { ...registeredUser, plan: "Premium" }
          : registeredUser
      );
      saveRegisteredUsers(users);
    }
  };

  const logout = () => {
    removeUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        upgradeToPremium,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
