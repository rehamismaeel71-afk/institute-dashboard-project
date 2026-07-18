import styles from "./StudentsTable.module.css";
import type { Student } from "../../../../data/students";
import ActionMenu from "./ActionMenu";

type StudentsTableProps = {
  students: Student[];
  isLoading?: boolean;
  onViewRequest?: (student: Student) => void;
  onDeleteRequest?: (student: Student) => void;
};

export default function StudentsTable({
  students,
  isLoading = false,
  onViewRequest,
  onDeleteRequest,
}: StudentsTableProps) {
  if (isLoading) {
    return (
      <div className={styles.tableWrapper}>
        <table className={styles.studentsTable}>
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Course</th>
              <th>Enrollment Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: 5 }).map((_, index) => (
              <tr key={`skeleton-${index}`}>
                <td>
                  <div className={styles.studentCell}>
                    <div className={`${styles.avatar} ${styles.skeletonBlock}`} />
                    <div className={`${styles.skeletonLine} ${styles.nameSkeleton}`} />
                  </div>
                </td>

                <td>
                  <div className={`${styles.skeletonLine} ${styles.emailSkeleton}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.courseSkeleton}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.dateSkeleton}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonBadge} ${styles.skeletonBlock}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.actionsSkeleton}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3 className={styles.emptyTitle}>No students found</h3>
        <p className={styles.emptyDescription}>
          Try adjusting the search term to find a student.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.studentsTable}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Course</th>
            <th>Enrollment Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className={styles.studentCell}>
                  <img
                    className={styles.avatar}
                    src={student.avatar}
                    alt={student.name}
                  />

                  <div>
                    <div className={styles.name}>{student.name}</div>
                  </div>
                </div>
              </td>

              <td className={styles.emailCell}>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.enrollmentDate}</td>
              <td>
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
              </td>
              <td>
                <ActionMenu
                  studentName={student.name}
                  onView={() => onViewRequest?.(student)}
                  onDelete={() => onDeleteRequest?.(student)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
