export const usernameExists = (username, users) => {
  return users.some(
    (user) =>
      user.username.toLowerCase() === username.toLowerCase()
  );
};