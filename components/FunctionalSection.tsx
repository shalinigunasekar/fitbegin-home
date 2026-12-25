'use client';

import { ArrowRight, Dumbbell, Flame, Move, ShieldCheck } from 'lucide-react';
import { FUNCTIONAL_PILLARS } from '@/data/homeData';
import RevealOnScroll from './RevealOnScroll';
import styles from './FunctionalSection.module.css';

interface FunctionalSectionProps {
  onBookTrial: () => void;
}

function renderPillarIcon(index: number) {
  switch (index) {
    case 0:
      return <Dumbbell size={20} />;
    case 1:
      return <Move size={20} />;
    case 2:
      return <ShieldCheck size={20} />;
    default:
      return <Flame size={20} />;
  }
}

export default function FunctionalSection({
  onBookTrial,
}: FunctionalSectionProps) {
  return (
    <section id="functional-fitness" className={styles.section}>
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <span className="section-eyebrow">TRAIN FOR LIFE, NOT LIKES</span>
            <h2 className="section-title">
              The Science Behind Functional Fitness
            </h2>
            <p className="section-subtitle">
              We train your body for how it moves in everyday life—combining
              compound strength, balance, posture, and joint mobility so every
              step feels stronger.
            </p>
          </div>
        </RevealOnScroll>

        <div className={styles.grid}>
          {FUNCTIONAL_PILLARS.map((pillar, idx) => (
            <RevealOnScroll key={pillar.id} delay={idx * 70}>
              <article className={styles.card}>
                <div className={styles.topRow}>
                  <div className={styles.iconBox} aria-hidden="true">
                    {renderPillarIcon(idx)}
                  </div>
                  <span className={styles.tag}>{pillar.movement}</span>
                </div>
                <h3 className={styles.cardTitle}>{pillar.title}</h3>
                <p className={styles.cardDesc}>{pillar.description}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={120}>
          <div className={styles.ctaWrap}>
            <button
              type="button"
              className={styles.ctaBtn}
              onClick={onBookTrial}
            >
              Book a Free Movement Assessment <ArrowRight size={16} />
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}