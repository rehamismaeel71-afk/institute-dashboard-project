export type Course = {
  id: number;
  name: string;
  instructor: string;
  studentsCount: number;
  duration: string;
  status: "Active" | "Upcoming" | "Archived";
  description: string;
};

export const courses: Course[] = [
  {
    id: 1,
    name: "Computer Science Foundations",
    instructor: "Dr. Amelia Hart",
    studentsCount: 128,
    duration: "12 Weeks",
    status: "Active",
    description: "Core programming, logic, and software design principles for first-year learners.",
  },
  {
    id: 2,
    name: "Business Analytics",
    instructor: "Prof. Daniel Brooks",
    studentsCount: 74,
    duration: "10 Weeks",
    status: "Upcoming",
    description: "Data interpretation, dashboard reporting, and decision-making strategies.",
  },
  {
    id: 3,
    name: "Civil Engineering Design",
    instructor: "Mr. Ethan Walker",
    studentsCount: 61,
    duration: "14 Weeks",
    status: "Active",
    description: "Practical structural planning, drawing standards, and engineering methods.",
  },
  {
    id: 4,
    name: "Healthcare Operations",
    instructor: "Dr. Sophia Reed",
    studentsCount: 49,
    duration: "8 Weeks",
    status: "Archived",
    description: "Administrative workflow, service management, and operational performance.",
  },
  {
    id: 5,
    name: "Digital Marketing Strategy",
    instructor: "Ms. Chloe Martin",
    studentsCount: 88,
    duration: "9 Weeks",
    status: "Active",
    description: "Campaign planning, customer segmentation, and measurable digital growth.",
  },
  {
    id: 6,
    name: "Data Science Essentials",
    instructor: "Dr. Noah Patel",
    studentsCount: 94,
    duration: "11 Weeks",
    status: "Upcoming",
    description: "Introduction to analytics, experimentation, and applied predictive modeling.",
  },
];
