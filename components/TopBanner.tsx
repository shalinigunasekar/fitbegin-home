'use client';

import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import styles from './TopBanner.module.css';

interface TopBannerProps {
  onClaimOffer: () => void;
}

export default function TopBanner({ onClaimOffer }: TopBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className={styles.bar} role="region" aria-label="Studio announcement">
      <div className={`container ${styles.inner}`}>
        <div className={styles.message}>
          <span className={styles.badge}>FREE TRIAL</span>
          <span className={styles.text}>
            7-Day Functional Fitness Pass &amp; Movement Assessment — Limited Spots
          </span>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.ctaBtn}
            onClick={onClaimOffer}
          >
            Claim Now <ArrowRight size={14} />
          </button>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement banner"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}