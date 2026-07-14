import {
  HiBars3,
  HiMagnifyingGlass,
  HiOutlineBell,
  HiChevronDown,
} from "react-icons/hi2";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <button type="button" className={styles.menuButton} aria-label="Open menu">
          <HiBars3 />
        </button>

        <div className={styles.search}>
          <span>Search anything...</span>
          <HiMagnifyingGlass />
        </div>
      </div>

      <div className={styles.right}>
        <button type="button" className={styles.notification} aria-label="Notifications">
          <HiOutlineBell />
          <span className={styles.notificationDot} />
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>A</div>
          <span>Admin User</span>
          <HiChevronDown />
        </div>
      </div>
    </header>
  );
}