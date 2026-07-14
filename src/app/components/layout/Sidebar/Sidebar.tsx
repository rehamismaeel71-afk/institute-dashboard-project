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
  { label: "Dashboard", icon: HiOutlineSquares2X2, active: true },
  { label: "Students", icon: HiOutlineUserGroup },
  { label: "Teachers", icon: HiOutlineAcademicCap },
  { label: "Courses", icon: HiOutlineBookOpen },
  { label: "Attendance", icon: HiOutlineCalendarDays },
  { label: "Reports", icon: HiOutlineChartBar },
  { label: "Settings", icon: HiOutlineCog6Tooth },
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
            <button
              key={item.label}
              type="button"
              className={`${styles.navItem} ${item.active ? styles.active : ""}`}
            >
              <Icon />
              {item.label}
            </button>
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