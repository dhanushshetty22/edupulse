import { User, Mail, GraduationCap, Calendar, Award, BookOpen } from "lucide-react";
import "./StudentProfile.css";

function StudentProfile() {
  return (
    <div className="student-profile">
      <div className="profile-banner">
        <div className="profile-avatar">S</div>
        <div>
          <h2>Student Name</h2>
          <p>Computer Science Student</p>
          <span className="id-chip">Student ID: EDU2026001</span>
        </div>
      </div>

      <h2 className="section-title">Personal information</h2>
      <div className="profile-details">
        <div className="profile-detail-card">
          <User />
          <div>
            <small>Full Name</small>
            <h3>Student Name</h3>
          </div>
        </div>

        <div className="profile-detail-card">
          <Mail />
          <div>
            <small>Email Address</small>
            <h3>student@example.com</h3>
          </div>
        </div>
      </div>

      <h2 className="section-title">Academic details</h2>
      <div className="profile-details">
        <div className="profile-detail-card">
          <GraduationCap />
          <div>
            <small>Department</small>
            <h3>Computer Science</h3>
          </div>
        </div>

        <div className="profile-detail-card">
          <Calendar />
          <div>
            <small>Academic Year</small>
            <h3>2026 - 2027</h3>
          </div>
        </div>

        <div className="profile-detail-card">
          <BookOpen />
          <div>
            <small>Average Marks</small>
            <h3>82.5%</h3>
          </div>
        </div>

        <div className="profile-detail-card">
          <Award />
          <div>
            <small>Achievement Credits</small>
            <h3>120 Points</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;