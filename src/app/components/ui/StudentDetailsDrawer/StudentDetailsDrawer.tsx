"use client";

import { useEffect, useRef } from "react";
import type { Student } from "../../../../data/students";
import styles from "./StudentDetailsDrawer.module.css";

type StudentDetailsDrawerProps = {
  isOpen: boolean;
  student: Student | null;
  onClose: () => void;
};

export default function StudentDetailsDrawer({
  isOpen,
  student,
  onClose,
}: StudentDetailsDrawerProps) {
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

  if (!isOpen || !student) {
    return null;
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close student details"
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.profileHeader}>
            <img className={styles.avatar} src={student.avatar} alt={student.name} />
            <div>
              <h2 id="student-details-title" className={styles.name}>
                {student.name}
              </h2>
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
            </div>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{student.email}</span>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.label}>Phone</span>
              <span className={styles.value}>{student.phone}</span>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.label}>Course</span>
              <span className={styles.value}>{student.course}</span>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.label}>Enrollment Date</span>
              <span className={styles.value}>{student.enrollmentDate}</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
