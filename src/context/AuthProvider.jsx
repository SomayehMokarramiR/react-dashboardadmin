import  { useEffect, useState } from "react";
import AuthContext from "./auth";

 function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // fetch("https://react-js-cms.iran.liara.run/api/auth/me", {
    //   method: "POST",
    // });

    setUser({ id: 1, username: "  سمیه مکرمی رستمی" });
  }, []);

  const login = () => {
    // fetch("https://react-js-cms.iran.liara.run/api/auth/login", {
    //   method: "POST",
    // });
    setUser({ id: 1, username: "  سمیه مکرمی رستمی" });
  };
  const logout = () => {
    // fetch("https://react-js-cms.iran.liara.run/api/auth/logout", {
    //   method: "POST",
    // });
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
}
export default AuthProvider;
