"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StudentsTable.module.css";

type ActionMenuItem = {
  label: string;
  onClick?: () => void;
  variant?: "default" | "danger";
};

type ActionMenuProps = {
  studentName?: string;
  title?: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  actions?: ActionMenuItem[];
};

export default function ActionMenu({
  studentName,
  title,
  onView,
  onEdit,
  onDelete,
  actions,
}: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const actionLabel = title ?? studentName ?? "item";

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className={styles.actionMenuWrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.actionButton}
        aria-label={`Actions for ${actionLabel}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        •••
      </button>

      {isOpen ? (
        <div className={styles.actionMenu} role="menu" aria-label={`Actions for ${actionLabel}`}>
          {(actions ?? [
            { label: "View", onClick: onView },
            { label: "Edit", onClick: onEdit },
            { label: "Delete", onClick: onDelete, variant: "danger" },
          ]).map((menuAction) => (
            <button
              key={menuAction.label}
              type="button"
              className={
                menuAction.variant === "danger"
                  ? styles.menuItemDanger
                  : styles.menuItem
              }
              role="menuitem"
              onClick={() => {
                closeMenu();
                menuAction.onClick?.();
              }}
            >
              {menuAction.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
