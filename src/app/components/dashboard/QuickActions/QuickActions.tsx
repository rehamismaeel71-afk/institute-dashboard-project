import styles from "./QuickActions.module.css";

type QuickActionsProps = {
  actions: Array<{
    label: string;
    description: string;
  }>;
};

export default function QuickActions({ actions }: QuickActionsProps) {
  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Quick Actions</h2>
          <p className={styles.subtitle}>
            Jump into common institute management tasks.
          </p>
        </div>
      </div>

      <div className={styles.actionsGrid}>
        {actions.map((action) => (
          <button key={action.label} className={styles.actionCard} type="button">
            <span className={styles.actionLabel}>{action.label}</span>
            <span className={styles.actionDescription}>{action.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
