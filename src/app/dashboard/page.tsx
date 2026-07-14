import Sidebar from "../components/layout/Sidebar/Sidebar";
import Navbar from "../components/layout/Navbar/Navbar";
import styles from "./dashboard.module.css";
import StatsCard from "../components/dashboard/StatsCard/StatsCard";
import {
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
} from "react-icons/hi2";
const stats = [
  {
    number: "1248",
    label: "TOTAL STUDENTS",
    note: "+24 this month",
    icon: HiOutlineUserGroup,
    featured: true,
  },
  {
    number: "32",
    label: "TEACHERS",
    note: "+2 this month",
    icon: HiOutlineAcademicCap,
  },
  {
    number: "18",
    label: "COURSES",
    note: "+3 this month",
    icon: HiOutlineBookOpen,
  },
  {
    number: "15",
    label: "EVENTS",
    note: "+1 this month",
    icon: HiOutlineCalendarDays,
  },
];

const students = [
  {
    name: "Liam Johnson",
    grade: "Grade 10",
    parent: "Sarah Johnson",
    status: "Active",
  },
  {
    name: "Olivia Smith",
    grade: "Grade 9",
    parent: "Michael Smith",
    status: "Active",
  },
  {
    name: "Noah Williams",
    grade: "Grade 8",
    parent: "Emma Williams",
    status: "Pending",
  },
  {
    name: "Emma Brown",
    grade: "Grade 11",
    parent: "James Brown",
    status: "Active",
  },
];

export default function DashboardPage() {
  return (
    <div className={styles.dashboardLayout}>
      <Sidebar />

      <main className={styles.mainContent}>
        <Navbar />

        <div className={styles.dashboardContent}>
          <header className={styles.dashboardHeader}>
            <div>
              <h1 className={styles.title}>Dashboard</h1>

              <p className={styles.welcomeText}>
                Welcome back, Admin! Here is what is happening in your school
                today.
              </p>
            </div>

            <button className={styles.addStudentButton}>
              ＋ Add Student
            </button>
          </header>

          <section className={styles.statsSection}>
           <div className={styles.statsGrid}>
                 {stats.map((item) => (
                  <StatsCard
                   key={item.label}
                   number={item.number}
                   label={item.label}
                   note={item.note}
                  icon={item.icon}
                  featured={item.featured}
                   />
                  ))}
            </div>
          </section>

          <section className={styles.studentsSection}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.sectionTitle}>Recent Students</h2>

                <p className={styles.sectionDescription}>
                  Latest students added to the institute.
                </p>
              </div>

              <button className={styles.viewAllButton}>View all</button>
            </div>

            <div className={styles.tableWrapper}>
              <table className={styles.studentsTable}>
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Grade</th>
                    <th>Parent</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.name}>
                      <td className={styles.studentName}>{student.name}</td>
                      <td>{student.grade}</td>
                      <td>{student.parent}</td>
                      <td>
                        <span
                          className={`${styles.status} ${
                            student.status === "Active"
                              ? styles.activeStatus
                              : styles.pendingStatus
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}