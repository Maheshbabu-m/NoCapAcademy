import { Avatar, Box, Typography, Divider } from "@mui/material";

// Utility to assign color based on initials
const getAvatarColor = (initials) => {
  const colors = {
    TB: "#b2dfdb", // Light Teal
    AM: "#f8bbd0", // Light Pink
    MJ: "#c5cae9", // Light Indigo
    GS: "#ffe0b2", // Light Orange
  };
  return colors[initials] || "#e0e0e0"; // Default Gray
};

const NotificationCard = ({ note }) => {
  const bgColor = getAvatarColor(note.senderInitials);

  return (
    <Box display="flex" flexDirection="column" p={2}>
      <Box display="flex" alignItems="center" gap={2}>
        <Avatar
          sx={{
            bgcolor: bgColor,
            color: "#000",
            fontWeight: "bold",
          }}
        >
          {note.senderInitials}
        </Avatar>

        <Box>
          <Typography fontWeight="bold">
            {note.sender} ({note.role}) messaged to {note.recipient} (Student)
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {note.time} | {note.course}
          </Typography>
        </Box>
      </Box>

      <Box mt={1} ml={7}>
        <Typography>{note.message}</Typography>
      </Box>

      <Divider sx={{ mt: 2 }} />
    </Box>
  );
};

export default NotificationCard;
