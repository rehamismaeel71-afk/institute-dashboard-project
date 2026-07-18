export type Student = {
  id: number;
  name: string;
  email: string;
  phone: string;
  course: string;
  enrollmentDate: string;
  status: "Active" | "Pending" | "Review";
  avatar: string;
};

export const students: Student[] = [
  {
    id: 1,
    name: "Liam Johnson",
    email: "liam.johnson@institute.edu",
    phone: "+1 (555) 210-1122",
    course: "Computer Science",
    enrollmentDate: "2026-01-14",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 2,
    name: "Olivia Smith",
    email: "olivia.smith@institute.edu",
    phone: "+1 (555) 210-1123",
    course: "Business Administration",
    enrollmentDate: "2026-02-03",
    status: "Pending",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 3,
    name: "Noah Williams",
    email: "noah.williams@institute.edu",
    phone: "+1 (555) 210-1124",
    course: "Civil Engineering",
    enrollmentDate: "2026-02-18",
    status: "Review",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 4,
    name: "Emma Brown",
    email: "emma.brown@institute.edu",
    phone: "+1 (555) 210-1125",
    course: "Healthcare Management",
    enrollmentDate: "2026-03-01",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 5,
    name: "Sophia Davis",
    email: "sophia.davis@institute.edu",
    phone: "+1 (555) 210-1126",
    course: "Marketing",
    enrollmentDate: "2026-03-07",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 6,
    name: "Mason Miller",
    email: "mason.miller@institute.edu",
    phone: "+1 (555) 210-1127",
    course: "Data Analytics",
    enrollmentDate: "2026-03-12",
    status: "Pending",
    avatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 7,
    name: "Ava Wilson",
    email: "ava.wilson@institute.edu",
    phone: "+1 (555) 210-1128",
    course: "Graphic Design",
    enrollmentDate: "2026-03-20",
    status: "Review",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 8,
    name: "James Martinez",
    email: "james.martinez@institute.edu",
    phone: "+1 (555) 210-1129",
    course: "Mechanical Engineering",
    enrollmentDate: "2026-04-02",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: 9,
    name: "Reham Al Ismaeel",
    email: "reham.alsmaeel@institute.edu",
    phone: "+1 (555) 210-1130",
    course: "Frontend AI",
    enrollmentDate: "2026-04-08",
    status: "Pending",
   avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&q=80",
  }
];
