import React, { useState } from "react";
import "./Header.css";
import { BiMenuAltRight } from "react-icons/bi";
import { getMenuStyles } from "../../utils/common";
import OutsideClickHandler from "react-outside-click-handler";
import { Link, NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import AddPropertyModal from "../AddPropertyModal/AddPropertyModal";
import useAuthCheck from "../../hooks/useAuthCheck";

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);
  const [modalOpened, setModalOpened] = useState(false);
  const { loginWithRedirect, isAuthenticated, user, logout } = useAuth0();
  const { validateLogin } = useAuthCheck();

  const handleAddPropertyClick = () => {
    if (validateLogin()) {
      setModalOpened(true);
    }
  };

  return (
    <section className="h-wrapper">
      <div className="flexCenter innerWidth paddings h-container">
        <Link to="/">
          <img src="/logo.webp" alt="LocoPro" width={480} height={211} />
        </Link>
        <OutsideClickHandler onOutsideClick={() => setMenuOpened(false)}>
          <div className="flexCenter h-menu" style={getMenuStyles(menuOpened)}>
            <NavLink to="/properties" className="navlink">
              Properties
            </NavLink>
            <a href="mailto:LOCOPRO@GMAIL.COM" className="navlink">
              Contact
            </a>
            <button type="button" className="h-plain" onClick={handleAddPropertyClick}>
              Add property
            </button>
            <AddPropertyModal opened={modalOpened} setOpened={setModalOpened} />
            {!isAuthenticated ? (
              <button className="button" onClick={loginWithRedirect}>
                Login
              </button>
            ) : (
              <ProfileMenu user={user} logout={logout} />
            )}
          </div>
        </OutsideClickHandler>
        <button type="button" className="menu-icon" aria-label="Menu" aria-expanded={menuOpened} onClick={() => setMenuOpened((prev) => !prev)}>
          <BiMenuAltRight size={30} />
        </button>
      </div>
    </section>
  );
};

export default Header;
