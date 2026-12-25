'use client';

import Image from 'next/image';
import { ArrowRight, ThumbsUp, TrendingUp } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './AboutSection.module.css';

interface AboutSectionProps {
  onLearnMore: () => void;
}

export default function AboutSection({ onLearnMore }: AboutSectionProps) {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className={styles.wrapper}>
            <span className={styles.orbTopLeft} aria-hidden="true" />
            <span className={styles.orbBottomRight} aria-hidden="true" />

            <div className={styles.card}>
              <div className={styles.left}>
                <span className={styles.pill}>About Company</span>

                <h2 className={styles.title}>
                  We believe in doing the right thing
                </h2>

                <p className={styles.description}>
                  Foster a supportive and inclusive environment where our team can
                  thrive. We believe in doing the right thing, always.
                </p>

                <div className={styles.highlights}>
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <div key={item.id} className={styles.miniCard}>
                      <div
                        className={`${styles.miniIcon} ${
                          item.iconKey === 'growth'
                            ? styles.yellowIcon
                            : styles.tealIcon
                        }`}
                        aria-hidden="true"
                      >
                        {item.iconKey === 'growth' ? (
                          <ThumbsUp size={16} />
                        ) : (
                          <TrendingUp size={16} />
                        )}
                      </div>
                      <h3 className={styles.miniTitle}>{item.title}</h3>
                      <p className={styles.miniDesc}>{item.description}</p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className={styles.learnBtn}
                  onClick={onLearnMore}
                >
                  Learn More <ArrowRight size={15} />
                </button>
              </div>

              <div className={styles.right}>
                <div className={styles.photoWrap}>
                  <Image
                    src="/images/about-gym.jpg"
                    alt="Group fitness session inside the FitBegin training studio"
                    width={460}
                    height={560}
                    className={styles.photo}
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}