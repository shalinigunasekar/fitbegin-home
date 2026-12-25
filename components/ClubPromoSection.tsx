'use client';

import Image from 'next/image';
import { Activity, ArrowRight, Users } from 'lucide-react';
import { CLUB_GALLERY } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './ClubPromoSection.module.css';

interface ClubPromoSectionProps {
  onExploreNow: () => void;
}

export default function ClubPromoSection({
  onExploreNow,
}: ClubPromoSectionProps) {
  return (
    <section id="club-promo" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className={styles.banner}>
            <div className={styles.left}>
              <span className={styles.pill}>Premium Fitness Experience</span>

              <h2 className={styles.title}>
                Build your best
                <br />
                body at our
                <br />
                <span className={styles.cyanText}>fitness club</span>
              </h2>

              <p className={styles.description}>
                Discover a space designed to inspire your best self. From
                cutting-edge equipment to expert coaching, group classes, and
                recovery zones — we have everything you need to transform.
              </p>

              <button
                type="button"
                className={styles.exploreBtn}
                onClick={onExploreNow}
              >
                Explore Now <ArrowRight size={15} />
              </button>
            </div>

            <div className={styles.right}>
              <div className={styles.mosaicFrame}>
                <div className={styles.mosaicGrid}>
                  {CLUB_GALLERY.map((photo, idx) => (
                    <div key={photo.src} className={styles.mosaicItem}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={260}
                        height={240}
                        className={`${styles.mosaicImg} ${
                          idx === 1 ? styles.offsetTop : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className={`${styles.floatBadge} ${styles.modernBadge}`}>
                  <span className={styles.modernIcon} aria-hidden="true">
                    <Activity size={16} />
                  </span>
                  <div>
                    <div className={styles.badgeTitle}>Modern</div>
                    <div className={styles.badgeSub}>Equipment</div>
                  </div>
                </div>

                <div className={`${styles.floatBadge} ${styles.supportBadge}`}>
                  <span className={styles.supportIcon} aria-hidden="true">
                    <Users size={16} />
                  </span>
                  <div>
                    <div className={styles.badgeTitle}>24/7</div>
                    <div className={styles.badgeSub}>Expert Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}