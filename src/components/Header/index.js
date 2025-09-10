import React from "react";
import { IconButton, Badge } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationPanel from "../NotificationPanel";
import { useState } from 'react';
import "./index.css"

function Header() {
  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <header className="header">
      <div className="logo-container">
        <img src="Learntek Logo.png" alt="Learntek Logo" className="logo" />
      </div>
      <div className="header-icons">
        <IconButton color="inherit" onClick={() => setOpenDrawer(true)}>
            <Badge badgeContent={2} color="primary">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        <AccountCircleIcon className="icon" />
      </div>
      <NotificationPanel open={openDrawer} onClose={() => setOpenDrawer(false)} />
    </header>
    
  );
}

export default Header;
