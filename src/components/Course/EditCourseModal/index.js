import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  OutlinedInput,
} from '@mui/material';

const uniqueDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function EditCourseModal({ open, handleClose, course, handleUpdateCourse }) {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    schedule: [],
    time: '',
    faculty: '',
    students: '',
    progress: '',
  });

  useEffect(() => {
    if (course) {
      setFormData({
        ...course,
        schedule: course.schedule ? course.schedule.split(', ').map(d => d.trim()) : [],
      });
    }
  }, [course]);

  const handleSave = () => {
    const updatedCourse = {
      ...formData,
      schedule: formData.schedule.join(', '),
    };
    handleUpdateCourse(updatedCourse);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
      <DialogTitle>Edit Course</DialogTitle>
      <DialogContent>
        <Typography variant="h6" mt={1}>Course Details</Typography>
        <Box display="flex" gap={2} flexWrap="wrap" mt={1}>
          <TextField
            label="Course ID"
            value={formData.id}
            fullWidth
            disabled
          />
          <TextField
            label="Course Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            fullWidth
          />
          <FormControl fullWidth>
            <InputLabel>Schedule</InputLabel>
            <Select
              multiple
              value={formData.schedule}
              onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
              input={<OutlinedInput label="Schedule" />}
            >
              {uniqueDays.map((day) => (
                <MenuItem key={day} value={day}>{day}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Faculty"
            value={formData.faculty}
            onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
            fullWidth
          />
          <TextField
            label="Assigned Students"
            value={formData.students}
            onChange={(e) => setFormData({ ...formData, students: e.target.value })}
            fullWidth
          />
          <TextField
            label="Time Slot"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            fullWidth
          />
          <TextField
            label="Classes Planned/Completed"
            value={formData.progress}
            onChange={(e) => setFormData({ ...formData, progress: e.target.value })}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" color="primary" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
