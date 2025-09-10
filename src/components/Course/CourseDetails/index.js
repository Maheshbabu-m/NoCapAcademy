import { Box, Typography, Paper, IconButton, Divider } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useLocation, useParams } from 'react-router-dom';

const CourseDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const course = location.state?.course;

  if (!course) {
    return (
      <Box p={3}>
        <Typography variant="h6">No course data found for {id}</Typography>
      </Box>
    );
  }

  return (
    <Box p={3} width="75vw">
      {/* Header */}
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate(-1)}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" ml={1}>
          {course.name} - {course.id}
        </Typography>
      </Box>

      {/* Tabs (Overview tab) */}
      <Box display="flex" mb={2}>
        <Typography
          sx={{
            borderBottom: '2px solid #1976d2',
            paddingBottom: '4px',
            fontWeight: 'bold',
            color: '#1976d2',
          }}
        >
          Overview
        </Typography>
      </Box>

      {/* Basic Details */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h6">Basic Details</Typography>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Box>
              <DetailRow label="Name" value={course.name} />
              <DetailRow label="Schedule" value={course.schedule} />
              <DetailRow label="Time Slot" value={course.time} />
              <DetailRow label="Assigned Faculty" value={course.faculty} />
              <DetailRow label="Assigned Students" value={course.students} />
              <DetailRow label="Classes Planned/Completed" value={course.progress} />
            </Box>
      </Paper>
    </Box>
  );
};

function DetailRow({ label, value }) {
  return (
    <Box display="flex" mb={1}>
      <Typography variant="body1" sx={{ width: '250px', fontWeight: 'bold' }}>
        {label}
      </Typography>
      <Typography variant="body1">{value}</Typography>
    </Box>
  );
}

export default CourseDetails;
