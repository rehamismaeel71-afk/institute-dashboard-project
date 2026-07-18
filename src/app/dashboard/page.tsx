"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./dashboard.module.css";
import StatsCard from "../components/dashboard/StatsCard/StatsCard";
import StudentsTable from "../components/dashboard/StudentsTable/StudentsTable";
import SearchInput from "../components/dashboard/StudentsTable/SearchInput";
import SortSelect from "../components/dashboard/StudentsTable/SortSelect";
import Pagination from "../components/dashboard/StudentsTable/Pagination";
import RecentCourses from "../components/dashboard/RecentCourses/RecentCourses";
import QuickActions from "../components/dashboard/QuickActions/QuickActions";
import ConfirmModal from "../components/ui/ConfirmModal/ConfirmModal";
import StudentDetailsDrawer from "../components/ui/StudentDetailsDrawer/StudentDetailsDrawer";
import { courses } from "../../data/courses";
import { students, type Student } from "../../data/students";

import {
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
  HiOutlineSparkles,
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
    number: String(courses.length),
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

type SortOption = "name" | "enrollmentDate";

const quickActions = [
  {
    label: "Review Courses",
    description: "Browse the full course catalog and latest updates.",
  },
  {
    label: "Schedule Session",
    description: "Plan teaching sessions and academic activities.",
  },
  {
    label: "Check Attendance",
    description: "Monitor learner participation across active courses.",
  },
];

const recentCourses = [...courses].slice(0, 4);

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("name");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [studentsData, setStudentsData] = useState<Student[]>(students);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const pageSize = 5;

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 450);

    return () => window.clearTimeout(timer);
  }, []);

  const filteredStudents = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const matchingStudents = normalizedSearch
      ? studentsData.filter((student) =>
          student.name.toLowerCase().includes(normalizedSearch),
        )
      : studentsData;

    return [...matchingStudents].sort((firstStudent, secondStudent) => {
      if (sortBy === "enrollmentDate") {
        return (
          new Date(firstStudent.enrollmentDate).getTime() -
          new Date(secondStudent.enrollmentDate).getTime()
        );
      }

      return firstStudent.name.localeCompare(secondStudent.name);
    });
  }, [searchTerm, sortBy, studentsData]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize),
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredStudents.slice(startIndex, startIndex + pageSize);
  }, [currentPage, filteredStudents]);

  const handleDeleteConfirm = () => {
    if (!studentToDelete) {
      return;
    }

    setStudentsData((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentToDelete.id),
    );
    setStudentToDelete(null);
  };

  return (
    <div className={styles.dashboardContent}>
      <header className={styles.dashboardHeader}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>

          <p className={styles.welcomeText}>
            Welcome back, Admin! Here is what is happening in your institute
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

      <section className={styles.overviewSection}>
        <div className={styles.courseOverviewGrid}>
          <RecentCourses courses={recentCourses} />
          <QuickActions actions={quickActions} />
        </div>
      </section>

      <section className={styles.studentsSection}>
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by student name"
        />

        <SortSelect value={sortBy} onChange={setSortBy} />

        <StudentsTable
          students={paginatedStudents}
          isLoading={isLoading}
          onViewRequest={setSelectedStudent}
          onDeleteRequest={setStudentToDelete}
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

      <ConfirmModal
        isOpen={studentToDelete !== null}
        title="Delete Student"
        message={`Are you sure you want to delete ${studentToDelete?.name}? This action cannot be undone.`}
        onCancel={() => setStudentToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />

      <StudentDetailsDrawer
        isOpen={selectedStudent !== null}
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}