import styles from "./CoursesTable.module.css";
import type { Course } from "../../../../data/courses";
import ActionMenu from "../StudentsTable/ActionMenu";

type CoursesTableProps = {
  courses: Course[];
  isLoading?: boolean;
  onViewRequest?: (course: Course) => void;
};

export default function CoursesTable({
  courses,
  isLoading = false,
  onViewRequest,
}: CoursesTableProps) {
  if (isLoading) {
    return (
      <div className={styles.tableWrapper}>
        <table className={styles.coursesTable}>
          <thead>
            <tr>
              <th>Course</th>
              <th>Instructor</th>
              <th>Students</th>
              <th>Duration</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: 5 }).map((_, index) => (
              <tr key={`course-skeleton-${index}`}>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.nameSkeleton}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.instructorSkeleton}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.countSkeleton}`} />
                </td>
                <td>
                  <div className={`${styles.skeletonLine} ${styles.durationSkeleton}`} />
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

  if (courses.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3 className={styles.emptyTitle}>No courses found</h3>
        <p className={styles.emptyDescription}>
          Try adjusting the search term to find a course.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.coursesTable}>
        <thead>
          <tr>
            <th>Course</th>
            <th>Instructor</th>
            <th>Students</th>
            <th>Duration</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td className={styles.courseName}>{course.name}</td>
              <td>{course.instructor}</td>
              <td>{course.studentsCount}</td>
              <td>{course.duration}</td>
              <td>
                <span
                  className={`${styles.statusBadge} ${
                    course.status === "Active"
                      ? styles.active
                      : course.status === "Upcoming"
                        ? styles.upcoming
                        : styles.archived
                  }`}
                >
                  {course.status}
                </span>
              </td>
              <td>
                <ActionMenu
                  title={course.name}
                  actions={[
                    {
                      label: "View",
                      onClick: () => onViewRequest?.(course),
                    },
                  ]}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
