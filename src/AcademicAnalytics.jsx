
import {
  BookOpen,
  TrendingUp,
  Target,
  CalendarCheck,
} from "lucide-react";

const subjects = [
  { name: "Mathematics", marks: 92, attendance: 95 },
  { name: "Physics", marks: 85, attendance: 88 },
  { name: "Chemistry", marks: 89, attendance: 92 },
  { name: "English", marks: 78, attendance: 90 },
  { name: "Computer Science", marks: 96, attendance: 98 },
];

function AcademicAnalytics() {
  return (
    <div className="academic-page">
      <div className="academic-heading">
        <h2>Academic Performance</h2>
        <p>Track your marks, attendance and subject-wise progress.</p>
      </div>

      <div className="academic-stats">
        <div className="stat-card">
          <BookOpen />
          <h3>Overall Average</h3>
          <h2>88%</h2>
          <p>Across all subjects</p>
        </div>

        <div className="stat-card">
          <TrendingUp />
          <h3>Best Subject</h3>
          <h2>96%</h2>
          <p>Computer Science</p>
        </div>

        <div className="stat-card">
          <Target />
          <h3>Lowest Subject</h3>
          <h2>78%</h2>
          <p>English</p>
        </div>

        <div className="stat-card">
          <CalendarCheck />
          <h3>Average Attendance</h3>
          <h2>93%</h2>
          <p>Overall attendance</p>
        </div>
      </div>

      <div className="academic-table-card">
        <h3>Subject-wise Performance</h3>

        <table className="academic-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Marks</th>
              <th>Attendance</th>
              <th>Performance</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.name}>
                <td>{subject.name}</td>
                <td>{subject.marks}%</td>
                <td>{subject.attendance}%</td>
                <td>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${subject.marks}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AcademicAnalytics;
