"use client";

import styles from "./VerifiedBadge.module.css";

interface VerifiedBadgeProps {
  verified: boolean;
  size?: "small" | "medium" | "large";
}

export default function VerifiedBadge({
  verified,
  size = "medium",
}: VerifiedBadgeProps) {
  if (!verified) return null;

  return (
    <span className={`${styles.badge} ${styles[size]}`} title="Talent Verified">
      ✓ Verified
    </span>
  );
}
