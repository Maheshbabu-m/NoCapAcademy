import {Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Notifications from "./components/Notifications";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Faculty from "./components/Faculty";
import Settings from "./components/Settings";
import CoursesPage from "./components/Course/CoursesPage";
import CourseDetails from "./components/Course/CourseDetails";
import "./App.css";
import EditCourseModal from "./components/Course/EditCourseModal";

function App() {
  return (
      <div className="app-container">
        <Header />
        <div className="main-content">
          <Sidebar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/faculty" element={<Faculty/>} />
              <Route path="/courses" element={<CoursesPage/>} />
              <Route path="/course-details/:id" element={<CourseDetails />} />
              <Route path="/edit-course" element={<EditCourseModal />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<Settings/>} />
            </Routes>
        </div>
      </div>
  );
}

export default App;
