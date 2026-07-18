"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./courses.module.css";
import SearchInput from "../components/dashboard/StudentsTable/SearchInput";
import Pagination from "../components/dashboard/StudentsTable/Pagination";
import CoursesTable from "../components/dashboard/CoursesTable/CoursesTable";
import CourseDetailsDrawer from "../components/ui/CourseDetailsDrawer/CourseDetailsDrawer";
import { courses, type Course } from "../../data/courses";

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const pageSize = 5;

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 350);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredCourses = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return normalizedSearch
      ? courses.filter((course) =>
          [course.name, course.instructor]
            .join(" ")
            .toLowerCase()
            .includes(normalizedSearch),
        )
      : courses;
  }, [searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / pageSize));

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredCourses.slice(startIndex, startIndex + pageSize);
  }, [currentPage, filteredCourses]);

  return (
    <div className={styles.contentWrapper}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Courses</h1>
          <p className={styles.subtitle}>Manage your institute course catalog.</p>
        </div>
      </header>

      <section className={styles.tableSection}>
        <div className={styles.controls}>
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by course or instructor"
          />
        </div>

        <CoursesTable
          courses={paginatedCourses}
          isLoading={isLoading}
          onViewRequest={setSelectedCourse}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => {
            if (page >= 1 && page <= totalPages) {
              setCurrentPage(page);
            }
          }}
        />
      </section>

      <CourseDetailsDrawer
        isOpen={selectedCourse !== null}
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
