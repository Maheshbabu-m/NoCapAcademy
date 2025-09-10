import { Drawer, Box, Typography, Divider, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import NotificationCard from "../NotificationCard";
import notifications from "../data/notifications";

const NotificationPanel = ({ open, onClose }) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box width={400} p={2}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Notifications ({notifications.unread.length})</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2 }} />

        {notifications.unread.map((note) => (
          <NotificationCard key={note.id} note={note} />
        ))}

        <Divider sx={{ my: 2 }} />

        <Box textAlign="center">
          <Typography color="primary" sx={{ cursor: "pointer", fontWeight: "bold" }}>
            VIEW ALL
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};

export default NotificationPanel;
