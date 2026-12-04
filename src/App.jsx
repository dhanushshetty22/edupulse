
import { useState } from "react";
import StudentProfile from "./StudentProfile";
import AcademicAnalytics from "./AcademicAnalytics";

import {
  LayoutDashboard,
  GraduationCap,
  ChartNoAxesCombined,
  Award,
  FileCheck,
  Settings,
  Bell,
  Search,
  User,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import "./App.css";

const marksData = [
  { month: "Jan", marks: 65 },
  { month: "Feb", marks: 72 },
  { month: "Mar", marks: 68 },
  { month: "Apr", marks: 80 },
  { month: "May", marks: 85 },
  { month: "Jun", marks: 91 },
];

const attendanceData = [
  { subject: "Maths", attendance: 92 },
  { subject: "Physics", attendance: 85 },
  { subject: "Chemistry", attendance: 95 },
  { subject: "English", attendance: 88 },
  { subject: "Computer", attendance: 97 },
];

function App() {
  const [page, setPage] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "academics", label: "Academics", icon: GraduationCap },
    { id: "predictions", label: "Predictions", icon: ChartNoAxesCombined },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "certificates", label: "Certificates", icon: FileCheck },
    { id: "profile", label: "Profile", icon: User },
  ];

  const pageTitles = {
    overview: "Dashboard",
    academics: "Academic Performance",
    predictions: "Predictions",
    achievements: "Achievements",
    certificates: "Certificates",
    profile: "My Profile",
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">
          Edu<span>Pulse</span>
        </h2>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.id}
                className={`nav-item ${
                  page === item.id ? "active" : ""
                }`}
                onClick={() => setPage(item.id)}
              >
                <Icon />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item">
            <Settings />
            Settings
          </a>

          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>Student Name</strong>
              <small>Student Account</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">
        <header className="topbar">
          <div>
            <h1>{pageTitles[page]}</h1>
            <p>
              {page === "overview"
                ? "Welcome back! Here's your academic overview."
                : `Explore your ${pageTitles[page].toLowerCase()} information.`}
            </p>
          </div>

          <div className="top-actions">
            <div className="search">
              <Search size={17} />
              <input placeholder="Search..." />
            </div>

            <Bell />

            <div className="avatar">S</div>
          </div>
        </header>

        {/* OVERVIEW PAGE */}
        {page === "overview" && (
          <>
            <section className="welcome">
              <h2>Welcome back, Student! 👋</h2>
              <p>
                Keep learning, keep growing. Here's your latest academic
                performance.
              </p>
            </section>

            <section className="stats">
              <div className="stat-card">
                <h3>Average Marks</h3>
                <h2>82.5%</h2>
                <p>↑ 5.2% from last semester</p>
              </div>

              <div className="stat-card">
                <h3>Attendance</h3>
                <h2>91.4%</h2>
                <p>↑ Great attendance</p>
              </div>

              <div className="stat-card">
                <h3>Achievement Credits</h3>
                <h2>120</h2>
                <p>↑ 20 credits earned</p>
              </div>

              <div className="stat-card">
                <h3>Class Rank</h3>
                <h2>Top 15%</h2>
                <p>↑ Excellent progress</p>
              </div>
            </section>

            <section className="charts">
              <div className="chart-card">
                <h3>Academic Performance</h3>

                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={marksData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="marks"
                      stroke="#a855f7"
                      strokeWidth={3}
                      dot={{ fill: "#a855f7", r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Subject Attendance</h3>

                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar
                      dataKey="attendance"
                      fill="#8b5cf6"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </>
        )}

        {/* PROFILE PAGE */}
        {page === "profile" && <StudentProfile />}

        {/* ACADEMICS PAGE */}
        {page === "academics" && <AcademicAnalytics />}

        {/* OTHER PAGES - COMING SOON */}
        {["predictions", "achievements", "certificates"].includes(page) && (
          <section className="chart-card" style={{ marginTop: 25 }}>
            <h2>{pageTitles[page]}</h2>
            <p style={{ color: "#a59bb6", marginTop: 12 }}>
              This section is being developed. More features coming soon!
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
