import { Box, Paper, Typography } from "@mui/material";
import NotificationCard from "../NotificationCard";

const notifications = {
  unread: [
    {
      id: 1,
      sender: "Thomas Banks",
      senderInitials: "TB",
      role: "Tutor",
      recipient: "James",
      time: "30 mins ago",
      course: "BIO150",
      message: "Let's go over the last experiment results together.",
    },
    {
      id: 2,
      sender: "Alice Monroe",
      senderInitials: "AM",
      role: "Tutor",
      recipient: "Emily",
      time: "1 hr ago",
      course: "ENG201",
      message: "Don't forget to review the assigned readings before our session.",
    },
  ],
  older: [
    {
      id: 3,
      sender: "Michael Johnson",
      senderInitials: "MJ",
      role: "Tutor",
      recipient: "Tom",
      time: "18 June at 09:24 AM",
      course: "MATH101",
      message: "I noticed some errors in your last assignment. Can we clarify them?",
    },
  ],
};



const Notifications = () => {
  return (
    <Box p={3} width="100%">
      <Typography variant="h4" fontWeight="bold" mb={3} textAlign="center">
        NOTIFICATIONS
      </Typography>

      {/* Unread Notifications */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography fontWeight="bold" mb={2}>
          Unread Notifications ({notifications.unread.length})
        </Typography>
        {notifications.unread.map((note) => (
          <NotificationCard key={note.id} note={note} />
        ))}
      </Paper>

      {/* Older Notifications */}
      <Paper sx={{ p: 2 }}>
        <Typography fontWeight="bold" mb={2}>
          Older Notifications
        </Typography>
        {notifications.older.map((note) => (
          <NotificationCard key={note.id} note={note} />
        ))}
      </Paper>
    </Box>
  );
};

export default Notifications;
