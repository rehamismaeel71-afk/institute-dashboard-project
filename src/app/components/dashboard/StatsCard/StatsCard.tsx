import styles from "./StatsCard.module.css";

type StatsCardProps = {
  number: string;
  label: string;
  note: string;
  icon: React.ElementType;
  featured?: boolean;
};

export default function StatsCard({
  number,
  label,
  note,
  icon: Icon,
  featured = false,
}: StatsCardProps) {
  return (
    <div
      className={`${styles.statCard} ${
        featured ? styles.featuredCard : ""
      }`}
    >
      <div className={styles.statIcon}>
        <Icon />
      </div>

      <h2 className={styles.statNumber}>{number}</h2>

      <p className={styles.statLabel}>{label}</p>

      <span className={styles.statNote}>{note}</span>
    </div>
  );
}