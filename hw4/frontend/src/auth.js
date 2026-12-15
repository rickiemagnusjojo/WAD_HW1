// src/auth.js - asks the back-end whether the JWT cookie is valid
export default {
  user: { authenticated: false },
  async authenticated() {
    try {
      const response = await fetch("http://localhost:3000/auth/authenticate", {
        credentials: "include", // send the jwt cookie
      });
      const data = await response.json();
      this.user.authenticated = data.authenticated;
      return data.authenticated;
    } catch (e) {
      console.log(e);
      return false;
    }
  },
};