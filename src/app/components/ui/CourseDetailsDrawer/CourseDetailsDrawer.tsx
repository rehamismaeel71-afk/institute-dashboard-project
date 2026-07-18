"use client";

import { useEffect, useRef } from "react";
import type { Course } from "../../../../data/courses";
import styles from "./CourseDetailsDrawer.module.css";

type CourseDetailsDrawerProps = {
  isOpen: boolean;
  course: Course | null;
  onClose: () => void;
};

export default function CourseDetailsDrawer({
  isOpen,
  course,
  onClose,
}: CourseDetailsDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !course) {
    return null;
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close course details"
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.profileHeader}>
            <div>
              <h2 id="course-details-title" className={styles.name}>
                {course.name}
              </h2>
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
            </div>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <span className={styles.label}>Instructor</span>
              <span className={styles.value}>{course.instructor}</span>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.label}>Students Count</span>
              <span className={styles.value}>{course.studentsCount}</span>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.label}>Duration</span>
              <span className={styles.value}>{course.duration}</span>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.label}>Description</span>
              <span className={styles.value}>{course.description}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
