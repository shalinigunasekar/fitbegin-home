'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Dumbbell } from 'lucide-react';
import BespokeModal from './BespokeModal';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  return (
    <>
      <section id="home" className={styles.hero} aria-label="FitBegin Hero Banner">
        <div className={styles.textureLayer} aria-hidden="true" />
        <div className={styles.ambientGlow} aria-hidden="true" />

        <div className={`container ${styles.grid}`}>
          {/* LEFT: Muscular Athlete Spotlight */}
          <div className={styles.mediaCol}>
            <div className={styles.spotlightBackdrop} aria-hidden="true" />
            <div className={styles.athleteWrap}>
              <Image
                src="/images/hero-athlete.jpg"
                alt="Muscular fitness athlete lifting weights under dramatic studio lighting"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
                className={styles.athleteImage}
              />
            </div>
            <div className={styles.edgeFade} aria-hidden="true" />
          </div>

          {/* RIGHT: Bold Editorial Headline & CTAs */}
          <div className={styles.contentCol}>
            <div className={styles.brandTag}>
              <Dumbbell size={14} aria-hidden="true" />
              <span>FITBEGIN PERFORMANCE CLUB</span>
            </div>

            <h1 className={styles.title}>
              <span className={styles.titleRed}>UNLEASH YOUR</span>
              <span className={styles.titleWhite}>STRONGEST SELF</span>
            </h1>

            <div className={styles.flareLine} aria-hidden="true" />

            <p className={styles.subtitle}>
              Push beyond your limits. Train smarter. Build strength. Become the
              best version of yourself with FITBEGIN.
            </p>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => setJoinModalOpen(true)}
              >
                JOIN NOW <ArrowRight size={17} />
              </button>

              <a href="#services" className={styles.secondaryBtn}>
                EXPLORE PROGRAMS
              </a>
            </div>
          </div>
        </div>
      </section>

      <BespokeModal
        modal={
          joinModalOpen
            ? {
                kind: 'booking',
                badge: 'FITBEGIN Membership',
                title: 'Start Your Transformation',
                subtitle:
                  'Enter your details to claim your studio pass and connect with a FitBegin coach.',
              }
            : null
        }
        onClose={() => setJoinModalOpen(false)}
      />
    </>
  );
}