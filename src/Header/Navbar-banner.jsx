import React from "react";
import moonIcon from "../components/cards/assets/desktop/icon-moon.svg";
import sunIcon from "../components/cards/assets/desktop/icon-sun.svg";
import logo from "../components/cards/assets/desktop/logo.svg";
import { Link } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

const Banner = ({ darkTheme, setDarkTheme }) => {
  // Body class + localStorage persistence are now handled centrally in
  // App.jsx (see the darkTheme effect) so refreshing the page keeps the
  // theme the user picked. This toggle just flips the boolean.
  const changeTheme = () => {
    setDarkTheme((prev) => !prev);
  };
  return (
    <div className="Navbar-header">
      <div className="navbar-logo">
        <Link to="/">
          <img src={logo} alt="" />
        </Link>
      </div>
      {/* Right-side controls (theme toggle + profile) are grouped and laid
          out with flex so the profile menu lives inside the navbar itself
          and scrolls/moves together with it, instead of floating
          independently (see ProfileMenu.jsx for the rest of the change). */}
      <div className="navbar-right-controls">
        <ul className="theme-toggle-container">
          <li className="icon-sun">
            <img src={sunIcon} alt="icon-sun.svg" />
          </li>
          <li>
            <input
              type="checkbox"
              className="theme-toggle-checkbox"
              checked={darkTheme}
              onChange={changeTheme}
            />
          </li>
          <li className="icon-moon">
            <img src={moonIcon} alt="icon-moon.svg" />
          </li>
        </ul>
        <ProfileMenu />
      </div>
    </div>
  );
};

export default Banner;
