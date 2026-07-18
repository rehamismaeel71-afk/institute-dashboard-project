import Link from "next/link";
import {
  HiOutlineSquares2X2,
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
  HiOutlineCog6Tooth,
  HiChevronDown,
} from "react-icons/hi2";
import styles from "./Sidebar.module.css";

const items = [
  { label: "Dashboard", icon: HiOutlineSquares2X2, href: "/dashboard", active: true },
  { label: "Students", icon: HiOutlineUserGroup, href: "/students" },
  { label: "Teachers", icon: HiOutlineAcademicCap, href: "/teachers" },
  { label: "Courses", icon: HiOutlineBookOpen, href: "/courses" },
  { label: "Attendance", icon: HiOutlineCalendarDays, href: "/attendance" },
  { label: "Reports", icon: HiOutlineChartBar, href: "/reports" },
  { label: "Settings", icon: HiOutlineCog6Tooth, href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <h2 className={styles.logo}>
          <span>Edu</span>Core
        </h2>
        <p>Institute Management</p>
      </div>

      <nav className={styles.nav}>
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`${styles.navItem} ${item.active ? styles.active : ""}`}
            >
              <Icon />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className={styles.user}>
        <div className={styles.avatar}>A</div>

        <div className={styles.userInfo}>
          <p>Admin User</p>
          <span>Super Admin</span>
        </div>

        <HiChevronDown className={styles.chevron} />
      </div>
    </aside>
  );
}