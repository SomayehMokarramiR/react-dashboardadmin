import React, { use, useContext } from "react";

import { FaMoon, FaSun } from "react-icons/fa";

import ThemeContext from "../../context/theme";
import SearchInput from "./components/SearchInput";
import Notifications from "./components/Notifications";
import Divider from "./components/Divider";
import Profile from "./components/Profile";


const Topbar = () => {
  // const { theme, toggleTheme } = useContext(ThemeContext);
  ///version 19 to top(useContext and use)
  const { theme, toggleTheme } = use(ThemeContext);
  return (
    <div className="w-full h-20 relative z-10 border-b primary-border-color flex items-center justify-between *:flex *:items-center *:gap-3">
      <div>
        <SearchInput />
      </div>

      <div>
        <Notifications />
        <Divider />
        <Profile />
        <button onClick={toggleTheme} className="primary-bg px-3 py-1.5">
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </div>
  );
};

export default Topbar;
