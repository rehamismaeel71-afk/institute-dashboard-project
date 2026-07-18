import styles from "./RecentStudents.module.css";
import type { Student } from "../../../../data/students";

type RecentStudentsProps = {
  students: Student[];
};

export default function RecentStudents({ students }: RecentStudentsProps) {
  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Recent Students</h2>
          <p className={styles.subtitle}>
            Latest registrations and enrollment updates.
          </p>
        </div>

        <button className={styles.viewAllButton}>View all</button>
      </div>

      <ul className={styles.studentList}>
        {students.map((student) => (
          <li key={student.id} className={styles.studentItem}>
            <img
              className={styles.avatar}
              src={student.avatar}
              alt={student.name}
            />

            <div className={styles.studentInfo}>
              <h3 className={styles.studentName}>{student.name}</h3>
              <p className={styles.studentCourse}>{student.course}</p>
            </div>

            <span
              className={`${styles.statusBadge} ${
                student.status === "Active"
                  ? styles.active
                  : student.status === "Pending"
                    ? styles.pending
                    : styles.review
              }`}
            >
              {student.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
