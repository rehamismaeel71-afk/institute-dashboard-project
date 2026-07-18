import styles from "./SortSelect.module.css";

type SortOption = "name" | "enrollmentDate";

type SortSelectProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className={styles.sortField}>
      <span className={styles.sortLabel}>Sort by</span>

      <select
        className={styles.sortSelect}
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
      >
        <option value="name">Name</option>
        <option value="enrollmentDate">Enrollment Date</option>
      </select>
    </label>
  );
}
