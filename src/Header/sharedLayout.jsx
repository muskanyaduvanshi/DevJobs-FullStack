import React from "react";
import { Outlet } from "react-router-dom";
import Banner from "./Navbar-banner";

// WHY THIS WRAPPER EXISTS:
// `.Navbar-header` is `position: absolute` (see Navbar.css / tablet-header.css
// / mobile-header.css), which removes it from normal document flow. The
// original Home page compensates for this itself - every one of its pieces
// (`.filter-bar`, `.cards-container`, etc.) is *also* absolutely positioned
// with a manually-tuned `top` offset that clears the header. Pages added
// afterwards (Login, Register, Profile, Applied/Saved Jobs, recruiter/admin
// dashboards, Job Details) are ordinary in-flow content, so without this
// wrapper they start rendering at y=0 - directly underneath/behind the
// header - which is exactly the "navbar overlaps content" bug.
// `.route-content-offset` just reserves flow space equal to the header's
// height. It has no `position` set, so it does NOT become a new positioning
// context - Home's internally absolutely-positioned children are completely
// unaffected by it and keep rendering exactly where they always did. Every
// other (normal-flow) page gets pushed below the header automatically. This
// is the single, global fix instead of a margin hardcoded per page.
const SharedLayout = ({ darkTheme, setDarkTheme }) => {
  return (
    <>
      <Banner darkTheme={darkTheme} setDarkTheme={setDarkTheme} />
      <div className="route-content-offset">
        <Outlet />
      </div>
    </>
  );
};

export default SharedLayout;
