'use client';

import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import styles from './PromoBanner.module.css';

interface PromoBannerProps {
  onClaimOffer: () => void;
}

const OFFER_PERKS = [
  '1-on-1 Movement Assessment',
  '7-Day Bootcamp Pass',
  'Beginner-Friendly Coaching',
];

export default function PromoBanner({ onClaimOffer }: PromoBannerProps) {
  return (
    <section
      className={styles.section}
      aria-label="Free functional fitness trial banner"
    >
      <div className="container">
        <RevealOnScroll>
          <div className={styles.banner}>
            <div className={styles.glowLeft} aria-hidden="true" />
            <div className={styles.glowRight} aria-hidden="true" />

            <div className={styles.content}>
              <span className={styles.pill}>
                <Sparkles size={14} aria-hidden="true" />
                FREE 7-DAY STUDIO TRIAL
              </span>

              <h2 className={styles.title}>
                Train for life,{' '}
                <span className={styles.highlight}>feel stronger</span> every day
              </h2>

              <p className={styles.subtitle}>
                Experience our functional training floor, smart equipment, and
                supportive coaches with zero commitment.
              </p>

              <ul className={styles.perks}>
                {OFFER_PERKS.map((perk) => (
                  <li key={perk} className={styles.perkItem}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={onClaimOffer}
              >
                Claim Free Trial <ArrowRight size={16} />
              </button>

              <a href="#services" className={styles.secondaryBtn}>
                View Programs
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}