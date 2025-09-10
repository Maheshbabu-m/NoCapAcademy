import React, { useState } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  MenuItem,
  Button,
  TablePagination,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  OutlinedInput,
  FormControl,
  InputLabel,
  Menu,
  Select,
  Grid,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { MdArrowForwardIos } from "react-icons/md";
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
//import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useNavigate } from 'react-router-dom';
import EditCourseModal from '../EditCourseModal';

const initialCourseData = [
  { id: 'MAT101', name: 'Mathematics', schedule: 'Mon, Tue, Wed', time: '08:00–10:00', faculty: 'Michael Jones', students: 2, progress: '12/25' },
  { id: 'BIO101', name: 'Biology', schedule: 'Tue, Thu', time: '10:00–12:00', faculty: 'Sarah Smith', students: 3, progress: '10/15' },
  { id: 'CHE101', name: 'Chemistry', schedule: 'Mon, Wed, Fri', time: '13:00–15:00', faculty: 'Emily Davis', students: 1, progress: '17/34' },
  { id: 'PHY103', name: 'Physics', schedule: 'Tue, Thu', time: '15:00–17:00', faculty: 'David Wilson', students: 2, progress: '10/59' },
  { id: 'CHE102', name: 'Chemistry', schedule: 'Mon, Fri', time: '09:00–11:00', faculty: 'Jessica Lee', students: 1, progress: '35/60' },
  { id: 'LIT101', name: 'Literature', schedule: 'Wed, Fri', time: '11:00–13:00', faculty: 'Chris Taylor', students: 2, progress: '12/15' },
  { id: 'HIS102', name: 'History', schedule: 'Mon, Thu', time: '10:00–12:00', faculty: 'Alex Morgan', students: 1, progress: '01/15' },
];

const uniqueDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const faculties = [...new Set(initialCourseData.map(c => c.faculty))];

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [day, setDay] = useState('');
  const [faculty, setFaculty] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [openDialog, setOpenDialog] = useState(false);
  const [courses, setCourses] = useState(initialCourseData);
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeRowId, setActiveRowId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const [newCourse, setNewCourse] = useState({
    id: '',
    name: '',
    schedule: [],
    startTime: '',
    endTime: '',
    faculty: '',
    students: '',
    progress: ''
  });

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = e => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const filteredData = courses.filter(c => {
    const matchesName = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesDay = c.schedule.toLowerCase().includes(day.toLowerCase());
    const matchesFaculty = c.faculty.toLowerCase().includes(faculty.toLowerCase());
    return matchesName && matchesDay && matchesFaculty;
  });

  // Create a new course
  const handleCreate = () => {
    const timeSlot = `${newCourse.startTime}–${newCourse.endTime}`;
    setCourses(prev => [...prev, {
      id: newCourse.id,
      name: newCourse.name,
      schedule: newCourse.schedule.join(', '),
      time: timeSlot,
      faculty: newCourse.faculty,
      students: parseInt(newCourse.students, 10),
      progress: newCourse.progress
    }]);
    setOpenDialog(false);
    setNewCourse({ id: '', name: '', schedule: [], startTime: '', endTime: '', faculty: '', students: '', progress: '' });
  };

  // Menu handling
  const handleMenuClick = (event, course) => {
    setAnchorEl(event.currentTarget);
    setSelectedCourse(course);
    setActiveRowId(course.id);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // View course details
  const handleView = () => {
    if (selectedCourse) {
      navigate(`/course-details/${selectedCourse.id}`, { state: { course: selectedCourse } });
      handleMenuClose();
    }
  };


  // Edit course
  const handleEdit = (course) => {
    setSelectedCourse(course);
    setEditOpen(true);
    handleMenuClose();
  };

  // Update course after editing
  const handleUpdateCourse = (updatedCourse) => {
    const updatedCourses = courses.map(c =>
      c.id === updatedCourse.id ? updatedCourse : c
    );
    setCourses(updatedCourses);
  };

  return (
    <Box p={3} width="75vw" position="relative">
      {/* Filters */}
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <FilterAltIcon color="action block" />
        <Typography variant="h6" fontWeight="bold">Filters</Typography>
        <TextField
          size="small"
          placeholder="Search by Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon style={{ cursor: 'pointer' }} />
              </InputAdornment>
            )
          }}
        />
        <TextField
          size="small"
          placeholder="Filter by day"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="start">
                <MdArrowForwardIos style={{ cursor: 'pointer' }} />
              </InputAdornment>
            )
          }}
        >
          {uniqueDays.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
        </TextField>
        <TextField
          size="small"
          placeholder="Filter by faculty"
          value={faculty}
          onChange={(e) => setFaculty(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="start">
                <MdArrowForwardIos style={{ cursor: 'pointer' }} />
              </InputAdornment>
            )
          }}
        >
          {faculties.map((f) => <MenuItem key={f} value={f}>{f}</MenuItem>)}
        </TextField>
        <Button onClick={() => {
          setSearch('');
          setDay('');
          setFaculty('');
        }}>Clear</Button>
      </Box>

      {/* Table */}
      <Paper elevation={2}>
        <TableContainer component={Paper}>
          <Table size='small'>
            <TableHead style={{ backgroundColor: 'lightgray' }}>
              <TableRow>
                <TableCell>Course ID</TableCell>
                <TableCell>Course Name</TableCell>
                <TableCell>Schedule</TableCell>
                <TableCell>Time Slot</TableCell>
                <TableCell>Assigned Faculty</TableCell>
                <TableCell>Assigned Students</TableCell>
                <TableCell>Classes Planned/Completed</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                <TableRow key={row.id} sx={{ height: 40, backgroundColor: activeRowId === row.id ? '#f5f5f5' : 'inherit' }}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.schedule}</TableCell>
                  <TableCell>{row.time}</TableCell>
                  <TableCell>{row.faculty}</TableCell>
                  <TableCell>{row.students}</TableCell>
                  <TableCell>{row.progress}</TableCell>
                  <TableCell>
                    <IconButton onClick={(e) => handleMenuClick(e, row)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={filteredData.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Items per page:"
          rowsPerPageOptions={[5, 7, 10, 25]}
        />
      </Paper>

      {/* Menu */}
      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        <MenuItem onClick={handleView}>View</MenuItem>
        <MenuItem onClick={() => handleEdit(selectedCourse)}>Edit</MenuItem>
      </Menu>

      {/* Floating Add Button */}
      <Fab color="primary" sx={{ position: 'fixed', bottom: 16, right: 16 }} onClick={() => setOpenDialog(true)}>
        <AddIcon />
      </Fab>

      {/* Create Course Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="md">
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Create Course
          <IconButton onClick={() => setOpenDialog(false)}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography variant="h6" mt={1}>Course Details</Typography>
          <Box display="flex" gap={2} flexWrap="wrap" mt={1}>
            <TextField label="Course ID" fullWidth value={newCourse.id} onChange={(e) => setNewCourse({ ...newCourse, id: e.target.value })} />
            <TextField label="Course Name*" fullWidth value={newCourse.name} onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })} />
            <FormControl fullWidth>
              <InputLabel>Schedule</InputLabel>
              <Select multiple value={newCourse.schedule} onChange={(e) => setNewCourse({ ...newCourse, schedule: e.target.value })} input={<OutlinedInput label="Schedule" />}>
                {uniqueDays.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField label="Assign Faculty (Optional)" fullWidth value={newCourse.faculty} onChange={(e) => setNewCourse({ ...newCourse, faculty: e.target.value })} />
            <TextField label="Assign Students (Optional)" fullWidth value={newCourse.students} onChange={(e) => setNewCourse({ ...newCourse, students: e.target.value })} />
          </Box>
          <Typography variant="h6" mt={3}>Class Duration</Typography>
          <Box display="flex" gap={2} flexWrap="wrap" mt={1} alignItems="center">

            {/* Start Time */}
            <Grid item xs={4}>
              <TextField
                label="Start Time"
                type="time"
                value={newCourse.startTime}
                onChange={(e) => setNewCourse({ ...newCourse, startTime: e.target.value })}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Typography>to</Typography>
            {/* End Time */}
            <Grid item xs={4}>
              <TextField
                label="End Time"
                type="time"
                value={newCourse.endTime}
                onChange={(e) => setNewCourse({ ...newCourse, endTime: e.target.value })}
                fullWidth
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            {/* Total Class Hours */}
            <Grid item xs={4}>
              <TextField
                label="Total Class Hours*"
                value={newCourse.totalHours}
                onChange={(e) => setNewCourse({ ...newCourse, progress: e.target.value })}
                fullWidth
              />
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate}>Create</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Course Modal */}
      {selectedCourse && (
        <EditCourseModal
          open={editOpen}
          handleClose={() => setEditOpen(false)}
          course={selectedCourse}
          handleUpdateCourse={handleUpdateCourse}
        />
      )}
    </Box>
  );
}
