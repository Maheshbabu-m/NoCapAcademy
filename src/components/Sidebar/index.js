import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
//import GroupIcon from "@mui/icons-material/Group";
import PeopleIcon from "@mui/icons-material/People";
import MenuBookIcon from "@mui/icons-material/MenuBook";
//import BookIcon from "@mui/icons-material/MenuBook";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./index.css";

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, to: "/" },
  { text: "Students", icon: <SchoolIcon />, to: "/students" },
  { text: "Faculty", icon: <PeopleIcon />, to: "/faculty" },
  { text: "Courses", icon: <MenuBookIcon />, to: "/courses" },
  { text: "Notifications", icon: <NotificationsIcon />, to: "/notifications" },
  { text: "Settings", icon: <SettingsIcon />, to: "/settings" },
];

function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  return (
      <nav className="sidebar">
        <ul className="sidebar-menu">
            {menuItems.map((item) => (
            <li
              key={item.text}
              className={active === item.text ? "active" : ""}
              onClick={() => setActive(item.text)}
            ><NavLink to={item.to} className="sidebar-links">
              <span className="icon">{item.icon}</span>
              <span className="text">{item.text}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
  );
}

export default Sidebar;
