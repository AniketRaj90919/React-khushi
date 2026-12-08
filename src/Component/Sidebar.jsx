import { useNavigate, useLocation } from "react-router-dom";
import DemoUser from "./DemoUser";
import NavButton from "./NavButton";
import "../CSS/Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    localStorage.removeItem("remember");
    navigate("/");
  }

  return (
    <aside className="dashboard-sidebar">

      <DemoUser />

      <div className="sidebar-menu">
        <h4>Dashboard</h4>

        <ul>
          <NavButton
            text="Overview"
            active={location.pathname === "/overview"}
            onClick={() => navigate("/overview")}
          />

          <NavButton
            text="Profile Setting"
            active={location.pathname === "/profile-setting"}
            onClick={() => navigate("/profile-setting")}
          />

          <NavButton
            text="Security"
            active={location.pathname === "/security"}
            onClick={() => navigate("/security")}
          />

          <NavButton
            text="Notification"
            active={location.pathname === "/notification"}
            onClick={() => navigate("/notification")}
          />
        </ul>
      </div>

      <div className="sidebar-menu">
        <h4>Quick Action</h4>

        <ul>
          <NavButton
            text="Help & Support"
            active={location.pathname === "/help-support"}
            onClick={() => navigate("/help-support")}
          />
        </ul>
      </div>

      <div className="sidebar-account">
        <h4>ACCOUNT</h4>

        <ul>
          <li onClick={handleLogout}>Sign out</li>
        </ul>
      </div>

    </aside>
  );
}

export default Sidebar;