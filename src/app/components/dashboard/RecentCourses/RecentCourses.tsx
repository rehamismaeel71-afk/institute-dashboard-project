import styles from "./RecentCourses.module.css";
import type { Course } from "../../../../data/courses";

type RecentCoursesProps = {
  courses: Course[];
};

export default function RecentCourses({ courses }: RecentCoursesProps) {
  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Recent Courses</h2>
          <p className={styles.subtitle}>
            Newly added and recently updated course offerings.
          </p>
        </div>

        <button className={styles.viewAllButton}>View all</button>
      </div>

      <ul className={styles.courseList}>
        {courses.map((course) => (
          <li key={course.id} className={styles.courseItem}>
            <div className={styles.courseInfo}>
              <h3 className={styles.courseName}>{course.name}</h3>
              <p className={styles.courseMeta}>
                {course.instructor} • {course.duration} • {course.studentsCount} students
              </p>
            </div>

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
          </li>
        ))}
      </ul>
    </div>
  );
}
