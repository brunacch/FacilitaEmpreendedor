export const auth = {
  isLogged: () => !!localStorage.getItem("token"),
  login:  () => localStorage.setItem("token", "demo"),
  logout: () => localStorage.removeItem("token"),
};