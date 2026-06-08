export const saveUser = (user) => {
  localStorage.setItem(
    "cineflow_user",
    JSON.stringify(user)
  );
};

export const getUser = () => {
  return JSON.parse(
    localStorage.getItem("cineflow_user")
  );
};

export const removeUser = () => {
  localStorage.removeItem("cineflow_user");
};

export const getRegisteredUsers = () => {
  return (
    JSON.parse(
      localStorage.getItem("cineflow_users")
    ) || []
  );
};

export const saveRegisteredUsers = (users) => {
  localStorage.setItem(
    "cineflow_users",
    JSON.stringify(users)
  );
};